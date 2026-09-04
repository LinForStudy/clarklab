"""Idempotently import the approved ClarkLab project catalog into PostgreSQL."""
from datetime import datetime, timezone
from json import loads
from pathlib import Path

from sqlalchemy import select

from app.db.session import SessionLocal
from app.models.project import Project

SEED_PATH = Path(__file__).resolve().parents[1] / "app" / "data" / "projects.seed.json"


def parse_date(value: str | None):
    if not value:
        return None
    return datetime.fromisoformat(value).replace(tzinfo=timezone.utc)


def apply(project: Project, data: dict) -> None:
    project.title = data["title"]
    project.short_description = data.get("shortDescription", "")
    project.description = data.get("description", project.short_description)
    project.type = data["type"]
    project.category = data.get("category", "")
    project.platforms = data.get("platforms", [])
    project.status = data.get("status", "developing")
    project.cover = data.get("cover", "")
    project.icon = data.get("icon", "Box")
    project.tags = data.get("tags", [])
    project.version = data.get("version")
    project.download_size = data.get("downloadSize")
    project.published_at = parse_date(data.get("publishedAt"))
    project.updated_at = parse_date(data.get("updatedAt"))
    project.featured = bool(data.get("featured", False))
    project.hero_featured = bool(data.get("heroFeatured", False))
    project.hero_order = data.get("heroOrder") if project.hero_featured else None
    project.action_type = data.get("actionType", "open")
    project.action_url = data.get("actionUrl")
    project.qrcode_url = data.get("qrcodeUrl")
    project.embed_url = data.get("embedUrl")
    project.display_orientation = data.get("displayOrientation", "responsive")
    project.screenshots = data.get("screenshots", [])
    project.features = data.get("features", [])
    project.audience = data.get("audience", [])
    project.changelog = data.get("changelog", [])
    project.seo = data.get("seo", {})
    project.is_public = True


def main() -> None:
    rows = loads(SEED_PATH.read_text(encoding="utf-8"))
    db = SessionLocal()
    try:
        for data in rows:
            project = db.scalar(select(Project).where(Project.slug == data["slug"]))
            if project is None:
                project = Project(slug=data["slug"])
                db.add(project)
            apply(project, data)
        db.commit()
        print(f"seeded_projects={len(rows)}")
    finally:
        db.close()


if __name__ == "__main__":
    main()