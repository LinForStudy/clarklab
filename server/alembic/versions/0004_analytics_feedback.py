"""add lightweight analytics feedback

Revision ID: 0004_analytics_feedback
Revises: 0003_uuid_string_ids
Create Date: 2026-09-03
"""

from alembic import op
import sqlalchemy as sa

revision = "0004_analytics_feedback"
down_revision = "0003_uuid_string_ids"
branch_labels = None
depends_on = None


def _id_column() -> sa.Column:
    return sa.Column("id", sa.String(length=36), primary_key=True)


def upgrade() -> None:
    op.create_table("analytics_daily_visitors", _id_column(), sa.Column("day", sa.Date(), nullable=False), sa.Column("visitor_hash", sa.String(length=64), nullable=False), sa.Column("source_host", sa.String(length=255), nullable=False, server_default="direct"), sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False), sa.UniqueConstraint("day", "visitor_hash", name="uq_analytics_daily_visitor"))
    op.create_index("ix_analytics_daily_visitors_day", "analytics_daily_visitors", ["day"])
    op.create_table("analytics_daily_content_uniques", _id_column(), sa.Column("day", sa.Date(), nullable=False), sa.Column("visitor_hash", sa.String(length=64), nullable=False), sa.Column("content_kind", sa.String(length=24), nullable=False), sa.Column("content_slug", sa.String(length=220), nullable=False), sa.Column("event_type", sa.String(length=32), nullable=False), sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False), sa.UniqueConstraint("day", "visitor_hash", "content_kind", "content_slug", "event_type", name="uq_analytics_content_unique"))
    op.create_index("ix_analytics_daily_content_uniques_day", "analytics_daily_content_uniques", ["day"])
    for table, unique in (("analytics_daily_metrics", ("day", "content_kind", "content_slug", "event_type", "uq_analytics_daily_metric")), ("analytics_content_totals", ("content_kind", "content_slug", "event_type", "uq_analytics_content_total")), ("analytics_daily_sources", ("day", "source_host", "uq_analytics_daily_source"))):
        columns = [_id_column()]
        if table != "analytics_content_totals": columns.append(sa.Column("day", sa.Date(), nullable=False))
        if table != "analytics_daily_sources": columns.extend([sa.Column("content_kind", sa.String(length=24), nullable=False), sa.Column("content_slug", sa.String(length=220), nullable=False, server_default=""), sa.Column("event_type", sa.String(length=32), nullable=False)])
        else: columns.append(sa.Column("source_host", sa.String(length=255), nullable=False))
        columns.append(sa.Column("count", sa.Integer(), nullable=False, server_default="0"))
        if table == "analytics_content_totals": columns.append(sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False))
        columns.append(sa.UniqueConstraint(*unique[:-1], name=unique[-1]))
        op.create_table(table, *columns)
        if table != "analytics_content_totals": op.create_index(f"ix_{table}_day", table, ["day"])
    op.create_table("analytics_maintenance", _id_column(), sa.Column("maintenance_key", sa.String(length=64), nullable=False, unique=True), sa.Column("last_run_day", sa.Date(), nullable=False))


def downgrade() -> None:
    op.drop_table("analytics_maintenance")
    for table in ("analytics_daily_sources", "analytics_content_totals", "analytics_daily_metrics", "analytics_daily_content_uniques", "analytics_daily_visitors"):
        op.drop_table(table)