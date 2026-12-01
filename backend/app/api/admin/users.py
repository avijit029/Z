"""User management (admin role only)."""

from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.auth import hash_password, require_admin
from app.db import get_db
from app.models import User, iso

router = APIRouter(prefix="/users", tags=["admin: users"])

Role = Literal["admin", "editor"]


class UserCreate(BaseModel):
    email: EmailStr = Field(max_length=191)
    name: str = Field(min_length=1, max_length=255)
    password: str = Field(min_length=10, max_length=128)
    role: Role = "editor"


class UserPatch(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=255)
    role: Role | None = None
    is_active: bool | None = None
    password: str | None = Field(default=None, min_length=10, max_length=128)


def _to_dict(u: User) -> dict:
    return {
        **u.public(),
        "is_active": u.is_active,
        "created_at": iso(u.created_at),
        "last_login_at": iso(u.last_login_at),
    }


def _get(db: Session, user_id: int) -> User:
    u = db.get(User, user_id)
    if u is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "User not found")
    return u


@router.get("")
def list_users(db: Session = Depends(get_db), _: User = Depends(require_admin)) -> list[dict]:
    return [_to_dict(u) for u in db.scalars(select(User).order_by(User.id)).all()]


@router.post("", status_code=status.HTTP_201_CREATED)
def create_user(
    payload: UserCreate, db: Session = Depends(get_db), _: User = Depends(require_admin)
) -> dict:
    email = str(payload.email).strip().lower()
    if db.scalar(select(User.id).where(User.email == email)) is not None:
        raise HTTPException(status.HTTP_409_CONFLICT, "A user with this email already exists")
    u = User(
        email=email,
        name=payload.name.strip(),
        password_hash=hash_password(payload.password),
        role=payload.role,
        is_active=True,
    )
    db.add(u)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, "A user with this email already exists")
    return _to_dict(u)


@router.patch("/{user_id}")
def update_user(
    user_id: int,
    payload: UserPatch,
    db: Session = Depends(get_db),
    me: User = Depends(require_admin),
) -> dict:
    u = _get(db, user_id)
    if u.id == me.id:
        # Guard against an admin locking themselves out.
        if payload.is_active is False:
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "You cannot deactivate yourself")
        if payload.role is not None and payload.role != "admin":
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "You cannot remove your own admin role")
    if payload.name is not None:
        u.name = payload.name.strip()
    if payload.role is not None:
        u.role = payload.role
    if payload.is_active is not None:
        u.is_active = payload.is_active
    if payload.password is not None:
        u.password_hash = hash_password(payload.password)
    db.commit()
    return _to_dict(u)


@router.delete("/{user_id}")
def delete_user(
    user_id: int, db: Session = Depends(get_db), me: User = Depends(require_admin)
) -> dict:
    u = _get(db, user_id)
    if u.id == me.id:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "You cannot delete yourself")
    db.delete(u)
    db.commit()
    return {"ok": True}
