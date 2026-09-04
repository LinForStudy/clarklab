from abc import ABC, abstractmethod
from typing import Any


class LLMProvider(ABC):
    @abstractmethod
    async def chat(self, messages: list[dict[str, str]], options: dict[str, Any] | None = None) -> dict[str, Any]:
        raise NotImplementedError

    async def stream_chat(self, messages: list[dict[str, str]], options: dict[str, Any] | None = None):
        raise NotImplementedError("Streaming is planned after the first JSON API version.")

