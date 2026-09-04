from datetime import UTC, date, datetime, timedelta
from hashlib import sha256
from urllib.parse import urlparse

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy import delete, func, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.analytics import AnalyticsContentTotal, AnalyticsDailyContentUnique, AnalyticsDailyMetric, AnalyticsDailySource, AnalyticsDailyVisitor, AnalyticsMaintenance
from app.models.article import Article
from app.models.project import Project
from app.schemas.analytics import AnalyticsEventRequest, DashboardLoginRequest
from app.services.analytics_security import DASHBOARD_COOKIE, require_dashboard, set_dashboard_cookie, verify_dashboard_password, visitor_id

router = APIRouter()
_CONTENT_EVENTS = {"article_view": "article", "project_view": "project", "tool_open": "project", "game_play": "project"}


def _source_host(request: Request) -> str:
    referrer = request.headers.get("referer", "")
    try:
        host = urlparse(referrer).hostname or "direct"
    except ValueError:
        host = "direct"
    return host[:255].lower()


def _visitor_hash(value: str) -> str:
    return sha256(value.encode()).hexdigest()


def _increment(db: Session, model, keys: dict, conflict_columns: list[str]) -> None:
    statement = insert(model).values(**keys, count=1).on_conflict_do_update(
        index_elements=conflict_columns,
        set_={"count": model.count + 1},
    )
    db.execute(statement)


def _prune(db: Session, today: date) -> None:
    state = db.scalar(select(AnalyticsMaintenance).where(AnalyticsMaintenance.maintenance_key == "retention"))
    if state and state.last_run_day == today:
        return
    cutoff = today - timedelta(days=180)
    for model in (AnalyticsDailyVisitor, AnalyticsDailyContentUnique, AnalyticsDailyMetric, AnalyticsDailySource):
        db.execute(delete(model).where(model.day < cutoff))
    if state:
        state.last_run_day = today
    else:
        db.add(AnalyticsMaintenance(maintenance_key="retention", last_run_day=today))


def _validate_content(db: Session, payload: AnalyticsEventRequest) -> tuple[str, str] | None:
    expected = _CONTENT_EVENTS.get(payload.eventType)
    if not expected:
        return None
    if payload.contentKind != expected or not payload.contentSlug:
        raise HTTPException(status_code=422, detail="Event content does not match event type.")
    if expected == "article":
        article = db.scalar(select(Article.id).where(Article.slug == payload.contentSlug, Article.status == "published", Article.is_public.is_(True)))
        if not article:
            raise HTTPException(status_code=404, detail="Article not found.")
    return expected, payload.contentSlug


@router.post("/analytics/events")
def record_event(payload: AnalyticsEventRequest, request: Request, response: Response, db: Session = Depends(get_db)) -> dict:
    today = datetime.now(UTC).date()
    visitor_hash = _visitor_hash(visitor_id(request, response))
    source = _source_host(request)
    _prune(db, today)
    new_visitor = db.execute(insert(AnalyticsDailyVisitor).values(day=today, visitor_hash=visitor_hash, source_host=source).on_conflict_do_nothing(constraint="uq_analytics_daily_visitor").returning(AnalyticsDailyVisitor.id)).scalar_one_or_none()
    if new_visitor:
        _increment(db, AnalyticsDailySource, {"day": today, "source_host": source}, ["day", "source_host"])
    content = _validate_content(db, payload)
    count = None
    if content:
        kind, slug = content
        unique = db.execute(insert(AnalyticsDailyContentUnique).values(day=today, visitor_hash=visitor_hash, content_kind=kind, content_slug=slug, event_type=payload.eventType).on_conflict_do_nothing(constraint="uq_analytics_content_unique").returning(AnalyticsDailyContentUnique.id)).scalar_one_or_none()
        if unique:
            _increment(db, AnalyticsDailyMetric, {"day": today, "content_kind": kind, "content_slug": slug, "event_type": payload.eventType}, ["day", "content_kind", "content_slug", "event_type"])
            _increment(db, AnalyticsContentTotal, {"content_kind": kind, "content_slug": slug, "event_type": payload.eventType}, ["content_kind", "content_slug", "event_type"])
        count = db.scalar(select(AnalyticsContentTotal.count).where(AnalyticsContentTotal.content_kind == kind, AnalyticsContentTotal.content_slug == slug, AnalyticsContentTotal.event_type == payload.eventType)) or 0
    db.commit()
    return {"count": count}


@router.get("/analytics/content-counts")
def content_counts(kind: str, slugs: str, db: Session = Depends(get_db)) -> dict:
    if kind not in {"article", "project"}:
        raise HTTPException(status_code=422, detail="Invalid content kind.")
    values = list(dict.fromkeys(value for value in slugs.split(",") if value))[:50]
    event = "article_view" if kind == "article" else "project_view"
    rows = db.execute(select(AnalyticsContentTotal.content_slug, AnalyticsContentTotal.count).where(AnalyticsContentTotal.content_kind == kind, AnalyticsContentTotal.event_type == event, AnalyticsContentTotal.content_slug.in_(values))).all()
    counts = {slug: 0 for slug in values}
    counts.update({slug: count for slug, count in rows})
    return {"counts": counts}


@router.post("/analytics/admin/session")
def dashboard_login(payload: DashboardLoginRequest, response: Response) -> dict:
    if not verify_dashboard_password(payload.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid dashboard password.")
    set_dashboard_cookie(response)
    return {"authenticated": True}


@router.delete("/analytics/admin/session")
def dashboard_logout(response: Response) -> dict:
    response.delete_cookie(DASHBOARD_COOKIE, path="/")
    return {"authenticated": False}


@router.get("/analytics/admin/overview")
def dashboard_overview(request: Request, range: int = 7, db: Session = Depends(get_db)) -> dict:
    if range not in {7, 30}:
        raise HTTPException(status_code=422, detail="Range must be 7 or 30.")
    require_dashboard(request)
    today = datetime.now(UTC).date()
    since = today - timedelta(days=range - 1)
    today_visitors = db.scalar(select(func.count()).select_from(AnalyticsDailyVisitor).where(AnalyticsDailyVisitor.day == today)) or 0
    trend = db.execute(select(AnalyticsDailyVisitor.day, func.count()).where(AnalyticsDailyVisitor.day >= since).group_by(AnalyticsDailyVisitor.day).order_by(AnalyticsDailyVisitor.day)).all()
    def popular(kind: str, event: str):
        if kind == "article":
            rows = db.execute(
                select(AnalyticsContentTotal.content_slug, Article.title, AnalyticsContentTotal.count)
                .join(Article, Article.slug == AnalyticsContentTotal.content_slug)
                .where(AnalyticsContentTotal.content_kind == kind, AnalyticsContentTotal.event_type == event)
                .order_by(AnalyticsContentTotal.count.desc())
                .limit(10)
            ).all()
            return [{"slug": slug, "title": title, "count": count} for slug, title, count in rows]
        return [{"slug": slug, "title": title, "count": count} for slug, title, count in db.execute(select(AnalyticsContentTotal.content_slug, Project.title, AnalyticsContentTotal.count).outerjoin(Project, Project.slug == AnalyticsContentTotal.content_slug).where(AnalyticsContentTotal.content_kind == kind, AnalyticsContentTotal.event_type == event).order_by(AnalyticsContentTotal.count.desc()).limit(10)).all()]
    event_totals = {event: db.scalar(select(func.coalesce(func.sum(AnalyticsDailyMetric.count), 0)).where(AnalyticsDailyMetric.day >= since, AnalyticsDailyMetric.event_type == event)) or 0 for event in ("tool_open", "game_play")}
    sources = [{"source": source, "count": count} for source, count in db.execute(select(AnalyticsDailySource.source_host, func.sum(AnalyticsDailySource.count)).where(AnalyticsDailySource.day >= since).group_by(AnalyticsDailySource.source_host).order_by(func.sum(AnalyticsDailySource.count).desc()).limit(10)).all()]
    return {"todayVisitors": today_visitors, "trend": [{"date": day.isoformat(), "count": count} for day, count in trend], "popularArticles": popular("article", "article_view"), "popularProjects": popular("project", "project_view"), "toolOpens": event_totals["tool_open"], "gamePlays": event_totals["game_play"], "sources": sources}