from app.config.settings import settings
from app.providers.embeddings.base import EmbeddingProvider
from app.providers.embeddings.openai_compatible import OpenAICompatibleEmbeddingProvider
from app.providers.llm.base import LLMProvider
from app.providers.llm.openai_compatible import OpenAICompatibleLLMProvider


def get_embedding_provider() -> EmbeddingProvider:
    if settings.embedding_provider == "openai_compatible":
        return OpenAICompatibleEmbeddingProvider()
    raise ValueError(f"Unsupported embedding provider: {settings.embedding_provider}")


def get_llm_provider() -> LLMProvider:
    if settings.llm_provider == "openai_compatible":
        return OpenAICompatibleLLMProvider()
    raise ValueError(f"Unsupported LLM provider: {settings.llm_provider}")

