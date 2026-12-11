from typing import Literal

from pydantic import BaseModel, Field


class SessionRequest(BaseModel):
    legacySessionId: str | None = Field(default=None, min_length=1, max_length=120)


class SessionResponse(BaseModel):
    sessionReady: bool
    migrated: bool = False


class AskRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=500)
    scope: Literal["admissions"] | None = None


class AskReference(BaseModel):
    articleId: str | None = None
    title: str
    slug: str
    score: float


class AskResponse(BaseModel):
    answer: str
    conversationId: str
    messageId: str
    references: list[AskReference]


class ConversationMessage(BaseModel):
    id: str
    role: str
    text: str
    createdAt: str
    references: list[AskReference] = []


class ConversationHistoryResponse(BaseModel):
    conversationId: str | None
    updatedAt: str | None
    messages: list[ConversationMessage]
    nextCursor: str | None = None


class SyncResponse(BaseModel):
    created: int
    updated: int
    skipped: int


class IndexResponse(BaseModel):
    indexed: int
    failed: int


class KnowledgeStatusResponse(BaseModel):
    articles: int
    indexedArticles: int
    chunks: int
    llmProvider: str
    llmModel: str
    llmConfigured: bool
    embeddingProvider: str
    embeddingModel: str
    embeddingConfigured: bool