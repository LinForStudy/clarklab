import hmac
import secrets
from hashlib import sha256

from fastapi import HTTPException, Request, Response, status

from app.config.settings import settings

ASK_SESSION_COOKIE = "clarklab_ask_session"
SESSION_ID_BYTES = 32


def new_session_id() -> str:
    return secrets.token_urlsafe(SESSION_ID_BYTES)


def sign_session_id(session_id: str) -> str:
    signature = hmac.new(settings.ask_session_secret.encode("utf-8"), session_id.encode("utf-8"), sha256).hexdigest()
    return f"{session_id}.{signature}"


def verify_signed_session(value: str | None) -> str | None:
    if not value or "." not in value:
        return None
    session_id, signature = value.rsplit(".", 1)
    if not session_id or not signature:
        return None
    expected = hmac.new(settings.ask_session_secret.encode("utf-8"), session_id.encode("utf-8"), sha256).hexdigest()
    if not hmac.compare_digest(signature, expected):
        return None
    return session_id


def set_session_cookie(response: Response, session_id: str) -> None:
    response.set_cookie(
        ASK_SESSION_COOKIE,
        sign_session_id(session_id),
        httponly=True,
        secure=True,
        samesite="lax",
        max_age=60 * 60 * 24 * 365,
        path="/",
    )


def read_session_from_cookie(request: Request) -> str | None:
    return verify_signed_session(request.cookies.get(ASK_SESSION_COOKIE))


def require_session(request: Request) -> str:
    session_id = read_session_from_cookie(request)
    if not session_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail={"code": "ASK_SESSION_REQUIRED", "message": "Ask session is missing or invalid."})
    return session_id