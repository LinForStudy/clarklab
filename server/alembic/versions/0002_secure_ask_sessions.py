"""secure ask sessions

Revision ID: 0002_secure_ask_sessions
Revises: 0001_knowledge_baseline
Create Date: 2026-09-02
"""

from alembic import op
import sqlalchemy as sa

revision = "0002_secure_ask_sessions"
down_revision = "0001_knowledge_baseline"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute(
        """
        WITH keepers AS (
            SELECT session_id, MIN(id) AS keep_id
            FROM ai_conversations
            GROUP BY session_id
        )
        UPDATE ai_messages m
        SET conversation_id = k.keep_id
        FROM ai_conversations c
        JOIN keepers k ON k.session_id = c.session_id
        WHERE m.conversation_id = c.id
          AND c.id <> k.keep_id
        """
    )
    op.execute(
        """
        DELETE FROM ai_conversations a
        USING ai_conversations b
        WHERE a.session_id = b.session_id
          AND a.id > b.id
        """
    )
    op.create_unique_constraint("uq_ai_conversations_session_id", "ai_conversations", ["session_id"])
    op.add_column("ai_references", sa.Column("article_title", sa.String(length=260), nullable=False, server_default=""))
    op.add_column("ai_references", sa.Column("article_slug", sa.String(length=220), nullable=False, server_default=""))
    op.execute(
        """
        UPDATE ai_references r
        SET article_title = COALESCE(a.title, ''),
            article_slug = COALESCE(a.slug, '')
        FROM articles a
        WHERE r.article_id = a.id
        """
    )
    op.alter_column("ai_references", "article_id", existing_type=sa.BigInteger(), nullable=True)
    op.alter_column("ai_references", "chunk_id", existing_type=sa.BigInteger(), nullable=True)
    op.drop_constraint("ai_references_article_id_fkey", "ai_references", type_="foreignkey")
    op.drop_constraint("ai_references_chunk_id_fkey", "ai_references", type_="foreignkey")
    op.create_foreign_key("ai_references_article_id_fkey", "ai_references", "articles", ["article_id"], ["id"], ondelete="SET NULL")
    op.create_foreign_key("ai_references_chunk_id_fkey", "ai_references", "knowledge_chunks", ["chunk_id"], ["id"], ondelete="SET NULL")


def downgrade() -> None:
    op.drop_constraint("ai_references_chunk_id_fkey", "ai_references", type_="foreignkey")
    op.drop_constraint("ai_references_article_id_fkey", "ai_references", type_="foreignkey")
    op.create_foreign_key("ai_references_chunk_id_fkey", "ai_references", "knowledge_chunks", ["chunk_id"], ["id"])
    op.create_foreign_key("ai_references_article_id_fkey", "ai_references", "articles", ["article_id"], ["id"])
    op.alter_column("ai_references", "chunk_id", existing_type=sa.BigInteger(), nullable=False)
    op.alter_column("ai_references", "article_id", existing_type=sa.BigInteger(), nullable=False)
    op.drop_column("ai_references", "article_slug")
    op.drop_column("ai_references", "article_title")
    op.drop_constraint("uq_ai_conversations_session_id", "ai_conversations", type_="unique")