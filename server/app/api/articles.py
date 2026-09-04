from math import ceil
from urllib.parse import unquote

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, selectinload

from app.db.session import get_db
from app.models.analytics import AnalyticsContentTotal
from app.models.article import Article, Category

router = APIRouter()


def _article_query():
    return select(Article).where(Article.status == "published", Article.is_public.is_(True))


def _decode_slug(value: str) -> str:
    slug = value
    for _ in range(2):
        decoded = unquote(slug)
        if decoded == slug:
            break
        slug = decoded
    return slug


def _article_summary(item: Article, view_count: int = 0) -> dict:
    return {
        "id": item.id,
        "title": item.title,
        "slug": item.slug,
        "summary": item.summary,
        "category": item.category.name if item.category else "精选笔记",
        "tags": [tag.name for tag in item.tags],
        "publishedAt": item.published_at,
        "updatedAt": item.updated_at,
        "indexStatus": item.index_status,
        "viewCount": view_count,
    }


@router.get("/articles")
def list_articles(
    page: int = Query(1, ge=1),
    pageSize: int = Query(20, ge=1, le=50),
    category: str | None = Query(default=None, min_length=1, max_length=160),
    q: str | None = Query(default=None, min_length=1, max_length=120),
    sort: str = Query(default="latest", pattern="^(latest|earliest)$"),
    db: Session = Depends(get_db),
) -> dict:
    stmt = _article_query().options(selectinload(Article.category), selectinload(Article.tags))
    count_stmt = select(func.count()).select_from(Article).where(Article.status == "published", Article.is_public.is_(True))

    if category and category != "全部":
        category_filter = Article.category.has(Category.name == category)
        stmt = stmt.where(category_filter)
        count_stmt = count_stmt.where(category_filter)

    if q:
        like = f"%{q.strip()}%"
        search_filter = or_(Article.title.ilike(like), Article.summary.ilike(like), Article.slug.ilike(like), Article.content_text.ilike(like))
        stmt = stmt.where(search_filter)
        count_stmt = count_stmt.where(search_filter)

    total = db.scalar(count_stmt) or 0
    total_pages = max(ceil(total / pageSize), 1)
    safe_page = min(page, total_pages)
    offset = (safe_page - 1) * pageSize
    time_col = func.coalesce(Article.published_at, Article.updated_at)
    order = (
        (time_col.desc(), Article.id.desc()) if sort == "latest" else (time_col.asc(), Article.id.asc())
    )
    articles = db.scalars(stmt.order_by(*order).offset(offset).limit(pageSize)).all()
    view_counts = dict(db.execute(select(AnalyticsContentTotal.content_slug, AnalyticsContentTotal.count).where(AnalyticsContentTotal.content_kind == "article", AnalyticsContentTotal.event_type == "article_view", AnalyticsContentTotal.content_slug.in_([article.slug for article in articles]))).all()) if articles else {}

    category_rows = db.execute(
        select(Category.name, func.count(Article.id))
        .join(Article, Article.category_id == Category.id)
        .where(Article.status == "published", Article.is_public.is_(True))
        .group_by(Category.name)
        .order_by(Category.name)
    ).all()

    return {
        "items": [_article_summary(item, view_counts.get(item.slug, 0)) for item in articles],
        "total": total,
        "page": safe_page,
        "pageSize": pageSize,
        "totalPages": total_pages,
        "categories": [{"name": name, "count": count} for name, count in category_rows],
    }


@router.get("/articles/{slug}")
def get_article(slug: str, db: Session = Depends(get_db)) -> dict:
    slug = _decode_slug(slug)
    article = db.scalar(
        _article_query()
        .where(Article.slug == slug)
        .options(selectinload(Article.category), selectinload(Article.tags))
    )
    if not article:
        raise HTTPException(status_code=404, detail="Article not found.")
    view_count = db.scalar(select(AnalyticsContentTotal.count).where(AnalyticsContentTotal.content_kind == "article", AnalyticsContentTotal.content_slug == article.slug, AnalyticsContentTotal.event_type == "article_view")) or 0
    return {
        **_article_summary(article, view_count),
        "content": article.content,
    }