from typing import Literal

from pydantic import BaseModel, Field


class AnalyticsEventRequest(BaseModel):
    eventType: Literal["site_visit", "article_view", "project_view", "tool_open", "game_play"]
    contentKind: Literal["article", "project"] | None = None
    contentSlug: str | None = Field(default=None, min_length=1, max_length=220, pattern=r"^[a-zA-Z0-9_\-\u4e00-\u9fff]+$")


class DashboardLoginRequest(BaseModel):
    password: str = Field(..., min_length=8, max_length=256)