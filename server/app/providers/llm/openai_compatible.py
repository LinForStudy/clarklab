from typing import Any

import httpx

from app.config.settings import settings
from app.providers.llm.base import LLMProvider


class OpenAICompatibleLLMProvider(LLMProvider):
    async def chat(self, messages: list[dict[str, str]], options: dict[str, Any] | None = None) -> dict[str, Any]:
        payload = {"model": settings.llm_model, "messages": messages}
        if options:
            payload.update(options)

        async with httpx.AsyncClient(base_url=settings.llm_base_url, timeout=90) as client:
            response = await client.post(
                "/chat/completions",
                headers={"Authorization": f"Bearer {settings.llm_api_key}"},
                json=payload,
            )
            response.raise_for_status()
            data = response.json()

        return {
            "answer": data["choices"][0]["message"]["content"],
            "model": data.get("model", settings.llm_model),
            "usage": data.get("usage", {}),
        }

