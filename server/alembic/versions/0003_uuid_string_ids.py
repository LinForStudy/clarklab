"""migrate integer identifiers to UUID strings

Revision ID: 0003_uuid_string_ids
Revises: 0002_secure_ask_sessions
Create Date: 2026-09-03
"""

from alembic import op

revision = "0003_uuid_string_ids"
down_revision = "0002_secure_ask_sessions"
branch_labels = None
depends_on = None


_FOREIGN_KEYS = (
    ("articles", "articles_category_id_fkey", "category_id", "categories", None),
    ("article_tags", "article_tags_article_id_fkey", "article_id", "articles", "CASCADE"),
    ("article_tags", "article_tags_tag_id_fkey", "tag_id", "tags", "CASCADE"),
    ("knowledge_chunks", "knowledge_chunks_article_id_fkey", "article_id", "articles", "CASCADE"),
    ("ai_messages", "ai_messages_conversation_id_fkey", "conversation_id", "ai_conversations", "CASCADE"),
    ("ai_references", "ai_references_message_id_fkey", "message_id", "ai_messages", "CASCADE"),
    ("ai_references", "ai_references_article_id_fkey", "article_id", "articles", "SET NULL"),
    ("ai_references", "ai_references_chunk_id_fkey", "chunk_id", "knowledge_chunks", "SET NULL"),
    ("knowledge_index_jobs", "knowledge_index_jobs_article_id_fkey", "article_id", "articles", "SET NULL"),
)

_ID_TABLES = (
    "categories",
    "tags",
    "articles",
    "knowledge_chunks",
    "ai_conversations",
    "ai_messages",
    "ai_references",
    "knowledge_index_jobs",
)

_COLUMN_SOURCES = (
    ("categories", "id", "categories"),
    ("tags", "id", "tags"),
    ("articles", "id", "articles"),
    ("articles", "category_id", "categories"),
    ("article_tags", "article_id", "articles"),
    ("article_tags", "tag_id", "tags"),
    ("knowledge_chunks", "id", "knowledge_chunks"),
    ("knowledge_chunks", "article_id", "articles"),
    ("ai_conversations", "id", "ai_conversations"),
    ("ai_messages", "id", "ai_messages"),
    ("ai_messages", "conversation_id", "ai_conversations"),
    ("ai_references", "id", "ai_references"),
    ("ai_references", "message_id", "ai_messages"),
    ("ai_references", "article_id", "articles"),
    ("ai_references", "chunk_id", "knowledge_chunks"),
    ("knowledge_index_jobs", "id", "knowledge_index_jobs"),
    ("knowledge_index_jobs", "article_id", "articles"),
)


def _uuid_sql(source: str, column: str) -> str:
    # Stable per-table UUIDs keep every existing foreign-key relationship intact.
    digest = f"md5('{source}:' || {column}::text)"
    return (
        f"substr({digest}, 1, 8) || '-' || substr({digest}, 9, 4) || '-' || "
        f"substr({digest}, 13, 4) || '-' || substr({digest}, 17, 4) || '-' || substr({digest}, 21, 12)"
    )


def upgrade() -> None:
    for table, constraint, _column, _target, _ondelete in _FOREIGN_KEYS:
        op.drop_constraint(constraint, table, type_="foreignkey")

    for table in _ID_TABLES:
        op.execute(f'ALTER TABLE "{table}" ALTER COLUMN id DROP DEFAULT')

    for table, column, source in _COLUMN_SOURCES:
        expression = _uuid_sql(source, column)
        op.execute(
            f'ALTER TABLE "{table}" ALTER COLUMN "{column}" TYPE VARCHAR(36) '
            f'USING CASE WHEN "{column}" IS NULL THEN NULL ELSE ({expression}) END'
        )

    for table, constraint, column, target, ondelete in _FOREIGN_KEYS:
        op.create_foreign_key(constraint, table, target, [column], ["id"], ondelete=ondelete)

    for table in _ID_TABLES:
        op.execute(f'DROP SEQUENCE IF EXISTS "{table}_id_seq"')


def downgrade() -> None:
    raise RuntimeError(
        "0003_uuid_string_ids is intentionally irreversible after UUID rows are created; "
        "restore the pre-migration database backup instead."
    )