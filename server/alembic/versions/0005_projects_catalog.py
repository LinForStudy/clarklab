"""add projects catalog

Revision ID: 0005_projects_catalog
Revises: 0004_analytics_feedback
Create Date: 2026-09-03
"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = "0005_projects_catalog"
down_revision = "0004_analytics_feedback"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "projects",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("slug", sa.String(length=220), nullable=False),
        sa.Column("title", sa.String(length=260), nullable=False),
        sa.Column("short_description", sa.Text(), nullable=False, server_default=""),
        sa.Column("description", sa.Text(), nullable=False, server_default=""),
        sa.Column("type", sa.String(length=24), nullable=False),
        sa.Column("category", sa.String(length=120), nullable=False, server_default=""),
        sa.Column("platforms", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="[]"),
        sa.Column("status", sa.String(length=32), nullable=False, server_default="developing"),
        sa.Column("cover", sa.String(length=500), nullable=False, server_default=""),
        sa.Column("icon", sa.String(length=80), nullable=False, server_default="Box"),
        sa.Column("tags", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="[]"),
        sa.Column("version", sa.String(length=80), nullable=True),
        sa.Column("download_size", sa.String(length=80), nullable=True),
        sa.Column("published_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("featured", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("hero_featured", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("hero_order", sa.Integer(), nullable=True),
        sa.Column("action_type", sa.String(length=24), nullable=False, server_default="open"),
        sa.Column("action_url", sa.String(length=500), nullable=True),
        sa.Column("qrcode_url", sa.String(length=500), nullable=True),
        sa.Column("embed_url", sa.String(length=500), nullable=True),
        sa.Column("display_orientation", sa.String(length=24), nullable=False, server_default="responsive"),
        sa.Column("screenshots", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="[]"),
        sa.Column("features", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="[]"),
        sa.Column("audience", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="[]"),
        sa.Column("changelog", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="[]"),
        sa.Column("seo", postgresql.JSONB(astext_type=sa.Text()), nullable=False, server_default="{}"),
        sa.Column("is_public", sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("modified_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.UniqueConstraint("slug", name="uq_projects_slug"),
    )
    for name, columns in (("ix_projects_slug", ["slug"]), ("ix_projects_type", ["type"]), ("ix_projects_status", ["status"]), ("ix_projects_featured", ["featured"]), ("ix_projects_hero_featured", ["hero_featured"]), ("ix_projects_is_public", ["is_public"])):
        op.create_index(name, "projects", columns)


def downgrade() -> None:
    op.drop_table("projects")