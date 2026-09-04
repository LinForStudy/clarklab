import os

# Allow importing app modules (which read settings at import time) in tests,
# even when no server/.env exists. Values are placeholders; tests that touch
# the database or providers are expected to set up their own fixtures.
os.environ.setdefault("DATABASE_URL", "postgresql+psycopg://test:test@127.0.0.1:5432/test")
os.environ.setdefault("EMBEDDING_BASE_URL", "http://localhost/v1")
os.environ.setdefault("EMBEDDING_API_KEY", "test")
os.environ.setdefault("EMBEDDING_MODEL", "test")
os.environ.setdefault("EMBEDDING_DIMENSION", "1024")
os.environ.setdefault("LLM_BASE_URL", "http://localhost")
os.environ.setdefault("LLM_API_KEY", "test")
os.environ.setdefault("LLM_MODEL", "test")
os.environ.setdefault("INTERNAL_API_TOKEN", "test")
os.environ.setdefault("ASK_SESSION_SECRET", "test-secret-with-at-least-thirty-two-chars")