import asyncio

from app.db.session import SessionLocal
from app.providers.factory import get_embedding_provider
from app.services.index_service import IndexService


async def main() -> None:
    with SessionLocal() as db:
        result = await IndexService(db, get_embedding_provider()).index_pending()
    print(result)


if __name__ == "__main__":
    asyncio.run(main())

