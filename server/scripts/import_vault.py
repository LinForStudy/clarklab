import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.config.settings import settings
from app.db.session import SessionLocal
from app.services.article_service import ArticleService


def main() -> None:
    parser = argparse.ArgumentParser(description="Import the knowledge directory into the vector DB.")
    parser.add_argument(
        "--vault",
        default=settings.vault_dir,
        help=f"Path to the knowledge directory (default: {settings.vault_dir})",
    )
    args = parser.parse_args()

    vault_dir = Path(args.vault)
    if not vault_dir.exists():
        raise SystemExit(f"Vault directory not found: {vault_dir}")

    with SessionLocal() as db:
        result = ArticleService(db).sync_vault(vault_dir)
    print(result)


if __name__ == "__main__":
    main()