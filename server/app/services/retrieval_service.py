from dataclasses import dataclass

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config.settings import settings
from app.models.article import Article
from app.models.knowledge_chunk import KnowledgeChunk


@dataclass(frozen=True)
class RetrievedChunk:
    chunk_id: str
    article_id: str
    title: str
    slug: str
    heading_path: str
    content: str
    score: float
    rank: int


class RetrievalService:
    def __init__(self, db: Session):
        self.db = db

    def search(self, query_embedding: list[float], *, admissions: bool = False) -> list[RetrievedChunk]:
        distance = KnowledgeChunk.embedding.cosine_distance(query_embedding).label("distance")
        rows = self.db.execute(
            select(KnowledgeChunk, Article, distance)
            .join(Article, Article.id == KnowledgeChunk.article_id)
            .where(Article.status == "published", Article.is_public.is_(True), Article.index_status == "success")
            .where(Article.source_path.startswith("vault/02-招生项目/") if admissions else True)
            .order_by(distance)
            .limit(settings.rag_top_k * 3)
        ).all()

        by_article: dict[str, int] = {}
        results: list[RetrievedChunk] = []
        for chunk, article, raw_distance in rows:
            score = max(0.0, 1.0 - float(raw_distance))
            if score < settings.rag_min_score:
                continue
            article_count = by_article.get(article.id, 0)
            if article_count >= settings.rag_max_chunks_per_article:
                continue
            by_article[article.id] = article_count + 1
            results.append(
                RetrievedChunk(
                    chunk_id=chunk.id,
                    article_id=article.id,
                    title=article.title,
                    slug=article.slug,
                    heading_path=chunk.heading_path,
                    content=chunk.content,
                    score=score,
                    rank=len(results) + 1,
                )
            )
            if len(results) >= settings.rag_top_k:
                break
        return results

    def build_context(self, chunks: list[RetrievedChunk]) -> str:
        blocks: list[str] = []
        token_budget = 0
        for item in chunks:
            approx_tokens = len(item.content)
            if token_budget + approx_tokens > settings.rag_max_context_tokens * 2:
                break
            token_budget += approx_tokens
            blocks.append(
                "\n".join(
                    [
                        f"[chunk {item.rank}]",
                        f"title: {item.title}",
                        f"slug: {item.slug}",
                        f"heading_path: {item.heading_path}",
                        item.content,
                    ]
                )
            )
        return "\n\n".join(blocks)

