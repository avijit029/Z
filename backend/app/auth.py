"""Password hashing, JWT tokens and FastAPI auth dependencies."""

from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.config import JWT_ALGORITHM, JWT_EXPIRE_HOURS, JWT_SECRET
from app.db import get_db
from app.models import User

_bearer = HTTPBearer(auto_error=False)


# --- passwords ---------------------------------------------------------------

def hash_password(password: str) -> str:
    # bcrypt only uses the first 72 bytes; bcrypt>=5 raises on longer input.
    return bcrypt.hashpw(password.encode("utf-8")[:72], bcrypt.gensalt()).decode("ascii")


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8")[:72], password_hash.encode("ascii"))
    except (ValueError, TypeError):
        return False


# A valid hash used to equalise timing when the user does not exist.
_DUMMY_HASH = hash_password("timing-equaliser-not-a-real-password")


def dummy_verify(password: str) -> None:
    verify_password(password, _DUMMY_HASH)


# --- JWT ---------------------------------------------------------------------

def _secret() -> str:
    if not JWT_SECRET:
        raise HTTPException(
            status.HTTP_500_INTERNAL_SERVER_ERROR, "JWT_SECRET is not configured"
        )
    return JWT_SECRET


def create_token(user: User) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": str(user.id),
        "role": user.role,
        "iat": now,
        "exp": now + timedelta(hours=JWT_EXPIRE_HOURS),
    }
    return jwt.encode(payload, _secret(), algorithm=JWT_ALGORITHM)


def _unauthorized(detail: str = "Not authenticated") -> HTTPException:
    return HTTPException(
        status.HTTP_401_UNAUTHORIZED, detail, headers={"WWW-Authenticate": "Bearer"}
    )


# --- dependencies ------------------------------------------------------------

def current_user(
    creds: HTTPAuthorizationCredentials | None = Depends(_bearer),
    db: Session = Depends(get_db),
) -> User:
    if creds is None or creds.scheme.lower() != "bearer" or not creds.credentials:
        raise _unauthorized()
    try:
        payload = jwt.decode(creds.credentials, _secret(), algorithms=[JWT_ALGORITHM])
        user_id = int(payload["sub"])
    except jwt.ExpiredSignatureError:
        raise _unauthorized("Token expired")
    except (jwt.PyJWTError, KeyError, ValueError, TypeError):
        raise _unauthorized("Invalid token")
    user = db.get(User, user_id)
    if user is None or not user.is_active:
        raise _unauthorized("Invalid token")
    return user


def require_admin(user: User = Depends(current_user)) -> User:
    if user.role != "admin":
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Admin role required")
    return user
