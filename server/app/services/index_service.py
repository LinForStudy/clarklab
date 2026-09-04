from datetime import UTC, datetime

from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.config.settings import settings
from app.models.article import Article
from app.models.index_job import KnowledgeIndexJob
from app.models.knowledge_chunk import KnowledgeChunk
from app.providers.embeddings.base import EmbeddingProvider
from app.services.chunker import chunk_markdown


class IndexService:
    def __init__(self, db: Session, embeddings: EmbeddingProvider):
        self.db = db
        self.embeddings = embeddings

    async def index_pending(self, limit: int | None = None) -> dict[str, int]:
        stmt = select(Article).where(Article.index_status.in_(["pending", "failed"])).order_by(Article.updated_at)
        if limit:
            stmt = stmt.limit(limit)
        articles = list(self.db.scalars(stmt))
        success = failed = 0
        for article in articles:
            try:
                await self.index_article(article)
                success += 1
            except Exception as exc:
                failed += 1
                article.index_status = "failed"
                article.index_error = str(exc)[:1000]
                self.db.commit()
        return {"indexed": success, "failed": failed}

    async def index_article(self, article: Article) -> int:
        job = KnowledgeIndexJob(
            article_id=article.id,
            action="rebuild",
            status="running",
            embedding_model=settings.embedding_model,
            started_at=datetime.now(UTC),
        )
        self.db.add(job)
        article.index_status = "indexing"
        self.db.flush()

        chunks = chunk_markdown(article.content, article.title)
        texts = [chunk.content for chunk in chunks]
        vectors = await self.embeddings.embed_batch(texts) if texts else []

        if len(vectors) != len(chunks):
            raise RuntimeError("Embedding provider returned an unexpected vector count.")

        self.db.execute(delete(KnowledgeChunk).where(KnowledgeChunk.article_id == article.id))
        for chunk, vector in zip(chunks, vectors, strict=True):
            self.db.add(
                KnowledgeChunk(
                    article_id=article.id,
                    chunk_index=chunk.chunk_index,
                    heading_path=chunk.heading_path,
                    content=chunk.content,
                    content_hash=chunk.content_hash,
                    token_count=chunk.token_count,
                    embedding=vector,
                    embedding_model=settings.embedding_model,
                )
            )
        article.index_status = "success"
        article.indexed_at = datetime.now(UTC)
        article.index_error = None
        job.status = "success"
        job.chunk_count = len(chunks)
        job.finished_at = datetime.now(UTC)
        self.db.commit()
        return len(chunks)

