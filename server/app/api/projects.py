from datetime import UTC

import httpx
from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.config.settings import settings
from app.db.session import get_db
from app.models.analytics import AnalyticsContentTotal
from app.models.project import Project
from app.schemas.projects import ProjectListResponse, ProjectPayload, ProjectResponse
from app.services.analytics_security import require_dashboard

router = APIRouter()


def _serialize(project: Project) -> dict:
    return {
        "id": project.id,
        "slug": project.slug,
        "title": project.title,
        "shortDescription": project.short_description,
        "description": project.description,
        "type": project.type,
        "category": project.category,
        "platforms": project.platforms or [],
        "status": project.status,
        "cover": project.cover,
        "icon": project.icon,
        "tags": project.tags or [],
        "version": project.version,
        "downloadSize": project.download_size,
        "publishedAt": project.published_at,
        "updatedAt": project.updated_at,
        "featured": project.featured,
        "heroFeatured": project.hero_featured,
        "heroOrder": project.hero_order,
        "actionType": project.action_type,
        "actionUrl": project.action_url,
        "qrcodeUrl": project.qrcode_url,
        "embedUrl": project.embed_url,
        "displayOrientation": project.display_orientation,
        "screenshots": project.screenshots or [],
        "features": project.features or [],
        "audience": project.audience or [],
        "changelog": project.changelog or [],
        "seo": project.seo or None,
        "isPublic": project.is_public,
    }


def _apply(project: Project, payload: ProjectPayload) -> None:
    project.slug = payload.slug
    project.title = payload.title
    project.short_description = payload.shortDescription
    project.description = payload.description
    project.type = payload.type
    project.category = payload.category
    project.platforms = payload.platforms
    project.status = payload.status
    project.cover = payload.cover
    project.icon = payload.icon
    project.tags = payload.tags
    project.version = payload.version
    project.download_size = payload.downloadSize
    project.published_at = payload.publishedAt
    project.updated_at = payload.updatedAt
    project.featured = payload.featured
    project.hero_featured = payload.heroFeatured
    project.hero_order = payload.heroOrder if payload.heroFeatured else None
    project.action_type = payload.actionType
    project.action_url = payload.actionUrl
    project.qrcode_url = payload.qrcodeUrl
    project.embed_url = payload.embedUrl
    project.display_orientation = payload.displayOrientation
    project.screenshots = payload.screenshots
    project.features = payload.features
    project.audience = payload.audience
    project.changelog = [entry.model_dump(exclude_none=True) for entry in payload.changelog]
    project.seo = payload.seo.model_dump(exclude_none=True) if payload.seo else {}
    project.is_public = payload.isPublic


def _public_query():
    return select(Project).where(Project.is_public.is_(True))


def _notify_revalidate() -> None:
    if not settings.internal_api_token:
        return
    try:
        httpx.post(
            "http://web:3000/internal/revalidate-projects/",
            headers={"Authorization": f"Bearer {settings.internal_api_token}"},
            timeout=3,
        ).raise_for_status()
    except httpx.HTTPError:
        # A failed cache purge must not turn a completed admin save into a failed write.
        return


@router.get("/projects", response_model=ProjectListResponse)
def list_projects(
    request: Request,
    type: str | None = None,
    status_value: str | None = Query(default=None, alias="status"),
    featured: bool | None = None,
    hero: bool | None = None,
    include_unpublished: bool = False,
    db: Session = Depends(get_db),
) -> dict:
    if include_unpublished:
        require_dashboard(request)
        stmt = select(Project)
    else:
        stmt = _public_query()
    if type:
        stmt = stmt.where(Project.type == type)
    if status_value:
        stmt = stmt.where(Project.status == status_value)
    if featured is not None:
        stmt = stmt.where(Project.featured.is_(featured))
    if hero is not None:
        stmt = stmt.where(Project.hero_featured.is_(hero))
    items = db.scalars(stmt.order_by(Project.hero_order.asc().nullslast(), Project.updated_at.desc().nullslast(), Project.title.asc())).all()
    return {"items": [_serialize(item) for item in items], "total": len(items)}


@router.get("/projects/featured", response_model=ProjectListResponse)
def featured_projects(db: Session = Depends(get_db)) -> dict:
    items = db.scalars(_public_query().where(Project.featured.is_(True)).order_by(Project.hero_featured.desc(), Project.hero_order.asc().nullslast(), Project.updated_at.desc().nullslast())).all()
    return {"items": [_serialize(item) for item in items], "total": len(items)}


@router.get("/projects/{slug}", response_model=ProjectResponse)
def get_project(slug: str, db: Session = Depends(get_db)) -> dict:
    project = db.scalar(_public_query().where(Project.slug == slug))
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")
    return _serialize(project)


@router.post("/projects/admin", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(payload: ProjectPayload, request: Request, db: Session = Depends(get_db)) -> dict:
    require_dashboard(request)
    if db.scalar(select(Project.id).where(Project.slug == payload.slug)):
        raise HTTPException(status_code=409, detail="Project slug already exists.")
    project = Project()
    _apply(project, payload)
    db.add(project)
    db.commit()
    db.refresh(project)
    _notify_revalidate()
    return _serialize(project)


@router.put("/projects/admin/{slug}", response_model=ProjectResponse)
def update_project(slug: str, payload: ProjectPayload, request: Request, db: Session = Depends(get_db)) -> dict:
    require_dashboard(request)
    project = db.scalar(select(Project).where(Project.slug == slug))
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")
    if payload.slug != slug and db.scalar(select(Project.id).where(Project.slug == payload.slug, Project.id != project.id)):
        raise HTTPException(status_code=409, detail="Project slug already exists.")
    _apply(project, payload)
    db.commit()
    db.refresh(project)
    _notify_revalidate()
    return _serialize(project)


@router.delete("/projects/admin/{slug}")
def delete_project(slug: str, request: Request, db: Session = Depends(get_db)) -> dict:
    require_dashboard(request)
    project = db.scalar(select(Project).where(Project.slug == slug))
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")
    has_metrics = db.scalar(select(func.count()).select_from(AnalyticsContentTotal).where(AnalyticsContentTotal.content_kind == "project", AnalyticsContentTotal.content_slug == slug)) or 0
    if has_metrics:
        project.is_public = False
        db.commit()
        _notify_revalidate()
        return {"deleted": False, "archived": True}
    db.delete(project)
    db.commit()
    _notify_revalidate()
    return {"deleted": True, "archived": False}