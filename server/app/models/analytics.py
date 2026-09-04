from datetime import date, datetime

from sqlalchemy import Date, DateTime, Integer, String, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models.types import uuid_pk


class AnalyticsDailyVisitor(Base):
    __tablename__ = "analytics_daily_visitors"
    __table_args__ = (UniqueConstraint("day", "visitor_hash", name="uq_analytics_daily_visitor"),)

    id: Mapped[str] = uuid_pk()
    day: Mapped[date] = mapped_column(Date, index=True)
    visitor_hash: Mapped[str] = mapped_column(String(64))
    source_host: Mapped[str] = mapped_column(String(255), default="direct")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class AnalyticsDailyContentUnique(Base):
    __tablename__ = "analytics_daily_content_uniques"
    __table_args__ = (UniqueConstraint("day", "visitor_hash", "content_kind", "content_slug", "event_type", name="uq_analytics_content_unique"),)

    id: Mapped[str] = uuid_pk()
    day: Mapped[date] = mapped_column(Date, index=True)
    visitor_hash: Mapped[str] = mapped_column(String(64))
    content_kind: Mapped[str] = mapped_column(String(24))
    content_slug: Mapped[str] = mapped_column(String(220))
    event_type: Mapped[str] = mapped_column(String(32))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class AnalyticsDailyMetric(Base):
    __tablename__ = "analytics_daily_metrics"
    __table_args__ = (UniqueConstraint("day", "content_kind", "content_slug", "event_type", name="uq_analytics_daily_metric"),)

    id: Mapped[str] = uuid_pk()
    day: Mapped[date] = mapped_column(Date, index=True)
    content_kind: Mapped[str] = mapped_column(String(24))
    content_slug: Mapped[str] = mapped_column(String(220), default="")
    event_type: Mapped[str] = mapped_column(String(32))
    count: Mapped[int] = mapped_column(Integer, default=0)


class AnalyticsContentTotal(Base):
    __tablename__ = "analytics_content_totals"
    __table_args__ = (UniqueConstraint("content_kind", "content_slug", "event_type", name="uq_analytics_content_total"),)

    id: Mapped[str] = uuid_pk()
    content_kind: Mapped[str] = mapped_column(String(24))
    content_slug: Mapped[str] = mapped_column(String(220))
    event_type: Mapped[str] = mapped_column(String(32))
    count: Mapped[int] = mapped_column(Integer, default=0)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class AnalyticsDailySource(Base):
    __tablename__ = "analytics_daily_sources"
    __table_args__ = (UniqueConstraint("day", "source_host", name="uq_analytics_daily_source"),)

    id: Mapped[str] = uuid_pk()
    day: Mapped[date] = mapped_column(Date, index=True)
    source_host: Mapped[str] = mapped_column(String(255))
    count: Mapped[int] = mapped_column(Integer, default=0)


class AnalyticsMaintenance(Base):
    __tablename__ = "analytics_maintenance"

    id: Mapped[str] = uuid_pk()
    maintenance_key: Mapped[str] = mapped_column(String(64), unique=True)
    last_run_day: Mapped[date] = mapped_column(Date)