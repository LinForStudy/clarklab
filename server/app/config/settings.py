from functools import lru_cache

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = Field(..., alias="DATABASE_URL")
    embedding_provider: str = Field("openai_compatible", alias="EMBEDDING_PROVIDER")
    embedding_base_url: str = Field(..., alias="EMBEDDING_BASE_URL")
    embedding_api_key: str = Field(..., alias="EMBEDDING_API_KEY")
    embedding_model: str = Field(..., alias="EMBEDDING_MODEL")
    embedding_dimension: int = Field(..., alias="EMBEDDING_DIMENSION")
    llm_provider: str = Field("openai_compatible", alias="LLM_PROVIDER")
    llm_base_url: str = Field(..., alias="LLM_BASE_URL")
    llm_api_key: str = Field(..., alias="LLM_API_KEY")
    llm_model: str = Field(..., alias="LLM_MODEL")
    rag_top_k: int = Field(8, alias="RAG_TOP_K")
    rag_min_score: float = Field(0.35, alias="RAG_MIN_SCORE")
    rag_max_chunks_per_article: int = Field(3, alias="RAG_MAX_CHUNKS_PER_ARTICLE")
    rag_max_context_tokens: int = Field(3500, alias="RAG_MAX_CONTEXT_TOKENS")
    question_max_length: int = Field(500, alias="QUESTION_MAX_LENGTH")
    internal_api_token: str = Field(..., alias="INTERNAL_API_TOKEN")
    ask_session_secret: str = Field(..., alias="ASK_SESSION_SECRET")
    ask_daily_limit: int = Field(50, alias="ASK_DAILY_LIMIT")
    analytics_cookie_secret: str | None = Field(None, alias="ANALYTICS_COOKIE_SECRET")
    dashboard_password_hash: str | None = Field(None, alias="DASHBOARD_PASSWORD_HASH")
    dashboard_session_secret: str | None = Field(None, alias="DASHBOARD_SESSION_SECRET")
    vault_dir: str = Field("content/knowledge", alias="VAULT_DIR")

    @model_validator(mode="after")
    def reject_placeholder_secrets(self) -> "Settings":
        for name in ("embedding_api_key", "llm_api_key", "internal_api_token", "ask_session_secret"):
            value = getattr(self, name)
            if not value or value.strip().lower() in {"replace-me", "change-me"}:
                raise ValueError(f"{name.upper()} must be configured and must not use a placeholder value.")
        if len(self.ask_session_secret) < 32:
            raise ValueError("ASK_SESSION_SECRET must be at least 32 characters.")
        for name in ("analytics_cookie_secret", "dashboard_session_secret"):
            value = getattr(self, name)
            if value and (len(value) < 32 or value.strip().lower() in {"replace-me", "change-me"}):
                raise ValueError(f"{name.upper()} must be at least 32 characters and must not use a placeholder value.")
        if bool(self.dashboard_password_hash) != bool(self.dashboard_session_secret):
            raise ValueError("DASHBOARD_PASSWORD_HASH and DASHBOARD_SESSION_SECRET must be configured together.")
        return self


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()