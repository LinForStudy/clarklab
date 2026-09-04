from datetime import datetime

from sqlalchemy import Boolean, DateTime, Integer, String, Text, func
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models.types import uuid_pk


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[str] = uuid_pk()
    slug: Mapped[str] = mapped_column(String(220), unique=True, index=True)
    title: Mapped[str] = mapped_column(String(260))
    short_description: Mapped[str] = mapped_column(Text, default="")
    description: Mapped[str] = mapped_column(Text, default="")
    type: Mapped[str] = mapped_column(String(24), index=True)
    category: Mapped[str] = mapped_column(String(120), default="")
    platforms: Mapped[list[str]] = mapped_column(JSONB, default=list)
    status: Mapped[str] = mapped_column(String(32), default="developing", index=True)
    cover: Mapped[str] = mapped_column(String(500), default="")
    icon: Mapped[str] = mapped_column(String(80), default="Box")
    tags: Mapped[list[str]] = mapped_column(JSONB, default=list)
    version: Mapped[str | None] = mapped_column(String(80), nullable=True)
    download_size: Mapped[str | None] = mapped_column(String(80), nullable=True)
    published_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    updated_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    featured: Mapped[bool] = mapped_column(Boolean, default=False, index=True)
    hero_featured: Mapped[bool] = mapped_column(Boolean, default=False, index=True)
    hero_order: Mapped[int | None] = mapped_column(Integer, nullable=True)
    action_type: Mapped[str] = mapped_column(String(24), default="open")
    action_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    qrcode_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    embed_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    display_orientation: Mapped[str] = mapped_column(String(24), default="responsive")
    screenshots: Mapped[list[str]] = mapped_column(JSONB, default=list)
    features: Mapped[list[str]] = mapped_column(JSONB, default=list)
    audience: Mapped[list[str]] = mapped_column(JSONB, default=list)
    changelog: Mapped[list[dict]] = mapped_column(JSONB, default=list)
    seo: Mapped[dict] = mapped_column(JSONB, default=dict)
    is_public: Mapped[bool] = mapped_column(Boolean, default=True, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    modified_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())