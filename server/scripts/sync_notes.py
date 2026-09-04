from pathlib import Path

from app.db.session import SessionLocal
from app.services.article_service import ArticleService


def main() -> None:
    with SessionLocal() as db:
        result = ArticleService(db).sync_directory(Path("content/notes"))
    print(result)


if __name__ == "__main__":
    main()

