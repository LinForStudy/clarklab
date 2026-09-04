from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, field_validator

ProjectType = Literal["tool", "game", "app"]
ProjectStatus = Literal["developing", "testing", "playable", "released", "paused"]
ActionType = Literal["open", "play", "download", "qrcode", "progress"]
Orientation = Literal["landscape", "portrait", "responsive"]


class ChangelogEntry(BaseModel):
    date: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    type: Literal["发布", "更新", "修复"]
    version: str | None = Field(default=None, max_length=80)
    content: str = Field(min_length=1, max_length=2000)


class ProjectSeo(BaseModel):
    title: str | None = Field(default=None, max_length=260)
    description: str | None = Field(default=None, max_length=1000)
    keywords: list[str] = Field(default_factory=list, max_length=30)
    ogImage: str | None = Field(default=None, max_length=500)


class ProjectPayload(BaseModel):
    slug: str = Field(min_length=1, max_length=220, pattern=r"^[a-z0-9][a-z0-9-]*$")
    title: str = Field(min_length=1, max_length=260)
    shortDescription: str = Field(default="", max_length=1000)
    description: str = Field(default="", max_length=10000)
    type: ProjectType
    category: str = Field(default="", max_length=120)
    platforms: list[str] = Field(default_factory=list, max_length=12)
    status: ProjectStatus = "developing"
    cover: str = Field(default="", max_length=500)
    icon: str = Field(default="Box", max_length=80)
    tags: list[str] = Field(default_factory=list, max_length=30)
    version: str | None = Field(default=None, max_length=80)
    downloadSize: str | None = Field(default=None, max_length=80)
    publishedAt: datetime | None = None
    updatedAt: datetime | None = None
    featured: bool = False
    heroFeatured: bool = False
    heroOrder: int | None = Field(default=None, ge=1, le=999)
    actionType: ActionType = "open"
    actionUrl: str | None = Field(default=None, max_length=500)
    qrcodeUrl: str | None = Field(default=None, max_length=500)
    embedUrl: str | None = Field(default=None, max_length=500)
    displayOrientation: Orientation = "responsive"
    screenshots: list[str] = Field(default_factory=list, max_length=30)
    features: list[str] = Field(default_factory=list, max_length=50)
    audience: list[str] = Field(default_factory=list, max_length=50)
    changelog: list[ChangelogEntry] = Field(default_factory=list, max_length=100)
    seo: ProjectSeo | None = None
    isPublic: bool = True

    @field_validator("platforms", "tags", "screenshots", "features", "audience")
    @classmethod
    def strip_values(cls, values: list[str]) -> list[str]:
        return [value.strip() for value in values if value.strip()]


class ProjectResponse(ProjectPayload):
    id: str
    publishedAt: datetime | None = None
    updatedAt: datetime | None = None


class ProjectListResponse(BaseModel):
    items: list[ProjectResponse]
    total: int