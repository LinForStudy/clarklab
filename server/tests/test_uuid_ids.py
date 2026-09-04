from uuid import UUID

from sqlalchemy import String

from app.models import AIConversation, AIMessage, AIReference, Article, Category, KnowledgeChunk, KnowledgeIndexJob, Tag
from app.models.article import ArticleTag
from app.models.types import new_uuid


def test_new_uuid_returns_canonical_uuid_string() -> None:
    value = new_uuid()
    assert str(UUID(value)) == value
    assert len(value) == 36


def test_all_identifiers_use_varchar_36() -> None:
    id_columns = [
        Category.__table__.c.id,
        Tag.__table__.c.id,
        Article.__table__.c.id,
        Article.__table__.c.category_id,
        ArticleTag.c.article_id,
        ArticleTag.c.tag_id,
        KnowledgeChunk.__table__.c.id,
        KnowledgeChunk.__table__.c.article_id,
        AIConversation.__table__.c.id,
        AIMessage.__table__.c.id,
        AIMessage.__table__.c.conversation_id,
        AIReference.__table__.c.id,
        AIReference.__table__.c.message_id,
        AIReference.__table__.c.article_id,
        AIReference.__table__.c.chunk_id,
        KnowledgeIndexJob.__table__.c.id,
        KnowledgeIndexJob.__table__.c.article_id,
    ]
    assert all(isinstance(column.type, String) and column.type.length == 36 for column in id_columns)


def test_primary_keys_generate_uuid_strings_in_application() -> None:
    for model in (Category, Tag, Article, KnowledgeChunk, AIConversation, AIMessage, AIReference, KnowledgeIndexJob):
        default = model.__table__.c.id.default
        assert default is not None and default.is_callable