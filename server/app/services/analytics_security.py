from base64 import b64decode
from hashlib import scrypt
from hmac import compare_digest, new
from secrets import token_urlsafe

from fastapi import HTTPException, Request, Response, status

from app.config.settings import settings

VISITOR_COOKIE = "clarklab_visitor"
DASHBOARD_COOKIE = "clarklab_dashboard"


def _secret(value: str | None) -> str:
    return value or settings.ask_session_secret


def _sign(value: str, secret: str | None) -> str:
    signature = new(_secret(secret).encode(), value.encode(), "sha256").hexdigest()
    return f"{value}.{signature}"


def _read_signed(value: str | None, secret: str | None) -> str | None:
    if not value or "." not in value:
        return None
    token, signature = value.rsplit(".", 1)
    return token if compare_digest(_sign(token, secret), value) else None


def visitor_id(request: Request, response: Response) -> str:
    value = _read_signed(request.cookies.get(VISITOR_COOKIE), settings.analytics_cookie_secret)
    if value:
        return value
    value = token_urlsafe(24)
    response.set_cookie(VISITOR_COOKIE, _sign(value, settings.analytics_cookie_secret), max_age=180 * 24 * 3600, httponly=True, secure=True, samesite="lax", path="/")
    return value


def verify_dashboard_password(password: str) -> bool:
    encoded = settings.dashboard_password_hash
    if not encoded:
        return False
    try:
        algorithm, n, r, p, salt, expected = encoded.split("$", 5)
        if algorithm != "scrypt":
            return False
        actual = scrypt(password.encode(), salt=b64decode(salt), n=int(n), r=int(r), p=int(p), dklen=len(b64decode(expected)))
        return compare_digest(actual, b64decode(expected))
    except (ValueError, TypeError):
        return False


def set_dashboard_cookie(response: Response) -> None:
    response.set_cookie(DASHBOARD_COOKIE, _sign("owner", settings.dashboard_session_secret), max_age=12 * 3600, httponly=True, secure=True, samesite="lax", path="/")


def require_dashboard(request: Request) -> None:
    if not settings.dashboard_password_hash or not settings.dashboard_session_secret or _read_signed(request.cookies.get(DASHBOARD_COOKIE), settings.dashboard_session_secret) != "owner":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Dashboard login required.")