from datetime import UTC, datetime, timedelta
from pathlib import Path
import time

from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request, Response, status
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.config.settings import settings
from app.db.session import get_db
from app.models.article import Article
from app.models.conversation import AIConversation, AIMessage, AIReference
from app.models.knowledge_chunk import KnowledgeChunk
from app.providers.factory import get_embedding_provider, get_llm_provider
from app.schemas.knowledge import (
    AskRequest,
    AskResponse,
    ConversationHistoryResponse,
    IndexResponse,
    KnowledgeStatusResponse,
    SessionRequest,
    SessionResponse,
    SyncResponse,
)
from app.services.article_service import ArticleService
from app.services.index_service import IndexService
from app.services.knowledge_service import KnowledgeService
from app.services.session_security import new_session_id, read_session_from_cookie, require_session, set_session_cookie

router = APIRouter()
_ask_hits: dict[str, list[float]] = {}
_ASK_WINDOW_SECONDS = 60
_ASK_MAX_PER_WINDOW = 12


@router.get("/knowledge/status", response_model=KnowledgeStatusResponse)
def knowledge_status(db: Session = Depends(get_db)) -> dict:
    articles = db.scalar(select(func.count()).select_from(Article)) or 0
    indexed_articles = db.scalar(select(func.count()).select_from(Article).where(Article.index_status == "success")) or 0
    chunks = db.scalar(select(func.count()).select_from(KnowledgeChunk)) or 0
    return {
        "articles": articles,
        "indexedArticles": indexed_articles,
        "chunks": chunks,
        "llmProvider": settings.llm_provider,
        "llmModel": settings.llm_model,
        "llmConfigured": bool(settings.llm_api_key and settings.llm_api_key != "replace-me"),
        "embeddingProvider": settings.embedding_provider,
        "embeddingModel": settings.embedding_model,
        "embeddingConfigured": bool(settings.embedding_api_key and settings.embedding_api_key != "replace-me"),
    }


@router.post("/knowledge/session", response_model=SessionResponse)
def create_session(payload: SessionRequest, request: Request, response: Response, db: Session = Depends(get_db)) -> dict:
    current_session = read_session_from_cookie(request)
    if current_session:
        return {"sessionReady": True, "migrated": False}

    legacy = (payload.legacySessionId or "").strip()
    session_id = legacy if legacy else new_session_id()
    _get_or_create_conversation(db, session_id)
    db.commit()
    set_session_cookie(response, session_id)
    return {"sessionReady": True, "migrated": bool(legacy)}


@router.get("/knowledge/conversations/current", response_model=ConversationHistoryResponse)
def conversation_history(
    request: Request,
    cursor: str | None = Query(default=None, min_length=36, max_length=36),
    limit: int = Query(default=20, ge=1, le=20),
    db: Session = Depends(get_db),
) -> dict:
    session_id = require_session(request)
    conversation = db.scalar(select(AIConversation).where(AIConversation.session_id == session_id))
    if not conversation:
        return {"conversationId": None, "updatedAt": None, "messages": [], "nextCursor": None}

    stmt = select(AIMessage).where(AIMessage.conversation_id == conversation.id)
    if cursor:
        cursor_message = db.get(AIMessage, cursor)
        if not cursor_message or cursor_message.conversation_id != conversation.id:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid conversation cursor.")
        stmt = stmt.where(
            (AIMessage.created_at < cursor_message.created_at)
            | ((AIMessage.created_at == cursor_message.created_at) & (AIMessage.id < cursor_message.id))
        )
    rows = db.scalars(stmt.order_by(AIMessage.created_at.desc(), AIMessage.id.desc()).limit(limit + 1)).all()
    has_more = len(rows) > limit
    messages_rows = list(reversed(rows[:limit]))
    message_ids = [message.id for message in messages_rows]

    refs_by_message: dict[int, list[dict]] = {message_id: [] for message_id in message_ids}
    if message_ids:
        ref_rows = db.scalars(
            select(AIReference)
            .where(AIReference.message_id.in_(message_ids))
            .order_by(AIReference.message_id.asc(), AIReference.rank.asc())
        ).all()
        for reference in ref_rows:
            refs_by_message.setdefault(reference.message_id, []).append(
                {
                    "articleId": reference.article_id,
                    "title": reference.article_title,
                    "slug": reference.article_slug,
                    "score": round(reference.similarity_score, 4),
                }
            )

    messages = []
    updated_at = conversation.updated_at.isoformat() if conversation.updated_at else None
    for message in messages_rows:
        created_at = message.created_at.isoformat() if message.created_at else ""
        if created_at:
            updated_at = created_at
        messages.append({"id": f"{message.id}-user", "role": "user", "text": message.question, "createdAt": created_at, "references": []})
        messages.append(
            {
                "id": f"{message.id}-assistant",
                "role": "assistant",
                "text": message.answer,
                "createdAt": created_at,
                "references": refs_by_message.get(message.id, [])[:3],
            }
        )

    next_cursor = str(messages_rows[0].id) if has_more and messages_rows else None
    return {"conversationId": str(conversation.id), "updatedAt": updated_at, "messages": messages, "nextCursor": next_cursor}


@router.delete("/knowledge/conversations/current")
def clear_conversation(request: Request, db: Session = Depends(get_db)) -> dict[str, bool]:
    session_id = require_session(request)
    conversation = db.scalar(select(AIConversation).where(AIConversation.session_id == session_id))
    if conversation:
        db.delete(conversation)
        db.commit()
    return {"cleared": True}


@router.post("/knowledge/ask", response_model=AskResponse)
async def ask(payload: AskRequest, request: Request, db: Session = Depends(get_db)) -> dict:
    session_id = require_session(request)
    _check_public_rate_limit(session_id)
    _check_daily_session_limit(db, session_id)
    if not settings.embedding_api_key or settings.embedding_api_key == "replace-me":
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail={"code": "EMBEDDING_NOT_CONFIGURED", "message": "Embedding provider is not configured."})
    if not settings.llm_api_key or settings.llm_api_key == "replace-me":
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail={"code": "LLM_NOT_CONFIGURED", "message": "LLM provider is not configured."})
    chunk_count = db.scalar(select(func.count()).select_from(KnowledgeChunk)) or 0
    if chunk_count == 0:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail={"code": "INDEX_NOT_READY", "message": "Knowledge index is not ready."})
    service = KnowledgeService(db, get_embedding_provider(), get_llm_provider())
    try:
        return await service.ask(session_id, payload.question, scope=payload.scope)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail={"code": "BAD_QUESTION", "message": str(exc)}) from exc
    except TimeoutError as exc:
        raise HTTPException(status_code=status.HTTP_504_GATEWAY_TIMEOUT, detail={"code": "MODEL_TIMEOUT", "message": "Model provider timed out."}) from exc
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail={"code": "MODEL_UPSTREAM_ERROR", "message": "Model provider failed."}) from exc


@router.post("/internal/knowledge/sync", response_model=SyncResponse)
def sync_notes(request: Request, authorization: str | None = Header(default=None), db: Session = Depends(get_db)) -> dict[str, int]:
    _require_local_request(request)
    _require_internal_token(authorization)
    notes_dir = Path("content/notes")
    if not notes_dir.exists():
        raise HTTPException(status_code=500, detail="content/notes is not mounted.")
    return ArticleService(db).sync_directory(notes_dir)


@router.post("/internal/knowledge/vault-sync", response_model=SyncResponse)
def sync_vault(request: Request, authorization: str | None = Header(default=None), db: Session = Depends(get_db)) -> dict[str, int]:
    _require_local_request(request)
    _require_internal_token(authorization)
    vault_dir = Path(settings.vault_dir)
    if not vault_dir.exists():
        raise HTTPException(status_code=500, detail=f"Vault directory is not mounted: {settings.vault_dir}")
    return ArticleService(db).sync_vault(vault_dir)


@router.post("/internal/knowledge/rebuild", response_model=IndexResponse)
async def rebuild_pending(request: Request, authorization: str | None = Header(default=None), db: Session = Depends(get_db)) -> dict[str, int]:
    _require_local_request(request)
    _require_internal_token(authorization)
    return await IndexService(db, get_embedding_provider()).index_pending()


@router.post("/internal/knowledge/revalidate")
def revalidate_articles(request: Request, authorization: str | None = Header(default=None)) -> dict[str, bool]:
    _require_local_request(request)
    _require_internal_token(authorization)
    return {"accepted": True}


def _get_or_create_conversation(db: Session, session_id: str) -> AIConversation:
    conversation = db.scalar(select(AIConversation).where(AIConversation.session_id == session_id))
    if conversation:
        return conversation
    conversation = AIConversation(session_id=session_id)
    db.add(conversation)
    try:
        db.flush()
    except IntegrityError:
        db.rollback()
        conversation = db.scalar(select(AIConversation).where(AIConversation.session_id == session_id))
        if not conversation:
            raise
    return conversation


def _require_internal_token(authorization: str | None) -> None:
    expected = f"Bearer {settings.internal_api_token}"
    if not authorization or authorization != expected:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid internal API token.")


def _require_local_request(request: Request) -> None:
    host = request.client.host if request.client else ""
    if host not in {"127.0.0.1", "::1", "localhost"}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Internal endpoint is only available locally.")


def _check_public_rate_limit(session_id: str) -> None:
    now = time.time()
    recent = [hit for hit in _ask_hits.get(session_id, []) if now - hit < _ASK_WINDOW_SECONDS]
    if len(recent) >= _ASK_MAX_PER_WINDOW:
        retry_after = max(1, int(_ASK_WINDOW_SECONDS - (now - recent[0])))
        _ask_hits[session_id] = recent
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail={"code": "ASK_RATE_LIMITED", "message": "Ask ClarkLab is rate limited."},
            headers={"Retry-After": str(retry_after)},
        )
    recent.append(now)
    _ask_hits[session_id] = recent


def _check_daily_session_limit(db: Session, session_id: str) -> None:
    conversation = db.scalar(select(AIConversation).where(AIConversation.session_id == session_id))
    if not conversation:
        return
    since = datetime.now(UTC) - timedelta(days=1)
    count = db.scalar(
        select(func.count()).select_from(AIMessage).where(AIMessage.conversation_id == conversation.id, AIMessage.created_at >= since)
    ) or 0
    if count >= settings.ask_daily_limit:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail={"code": "ASK_DAILY_LIMITED", "message": "Daily Ask ClarkLab limit reached."},
            headers={"Retry-After": str(60 * 60)},
        )