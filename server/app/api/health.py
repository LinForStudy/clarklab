from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func, select, text
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.article import Article
from app.models.knowledge_chunk import KnowledgeChunk

router = APIRouter()


@router.get("/health")
def health(db: Session = Depends(get_db)) -> dict[str, str]:
    db.execute(text("SELECT 1"))
    return {"status": "ok"}


@router.get("/health/ready")
def ready(db: Session = Depends(get_db)) -> dict[str, str]:
    db.execute(text("SELECT 1"))
    return {"status": "ready"}


@router.get("/health/content")
def content_ready(db: Session = Depends(get_db)) -> dict[str, int | str]:
    articles = db.scalar(select(func.count()).select_from(Article).where(Article.status == "published", Article.is_public.is_(True))) or 0
    chunks = db.scalar(select(func.count()).select_from(KnowledgeChunk)) or 0
    if articles <= 0:
        raise HTTPException(status_code=503, detail="No public articles are available.")
    return {"status": "ready", "articles": articles, "chunks": chunks}