"""Login, current user and dashboard summary."""

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import case, func, or_, select
from sqlalchemy.orm import Session

from app.auth import create_token, current_user, dummy_verify, verify_password
from app.db import get_db
from app.models import Document, Media, Submission, User, utcnow

router = APIRouter(tags=["admin: account"])


class LoginIn(BaseModel):
    email: str = Field(min_length=1, max_length=191)
    password: str = Field(min_length=1, max_length=1024)


@router.post("/login")
def login(payload: LoginIn, db: Session = Depends(get_db)) -> dict:
    email = payload.email.strip().lower()
    user = db.scalar(select(User).where(User.email == email))
    if user is None:
        dummy_verify(payload.password)
        ok = False
    else:
        ok = verify_password(payload.password, user.password_hash) and user.is_active
    if not ok:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED,
            "Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = create_token(user)
    user.last_login_at = utcnow()
    db.commit()
    return {"token": token, "user": user.public()}


@router.get("/me")
def me(user: User = Depends(current_user)) -> dict:
    return user.public()


@router.get("/summary")
def summary(db: Session = Depends(get_db), _: User = Depends(current_user)) -> dict:
    changed = or_(
        Document.published_data.is_(None), Document.data != Document.published_data
    )
    rows = db.execute(
        select(
            Document.type,
            func.count(Document.id),
            func.sum(case((changed, 1), else_=0)),
        )
        .group_by(Document.type)
        .order_by(Document.type)
    ).all()
    return {
        "types": [
            {"type": t, "count": int(c), "drafts": int(d or 0)} for t, c, d in rows
        ],
        "submissions_new": db.scalar(
            select(func.count(Submission.id)).where(Submission.status == "new")
        )
        or 0,
        "media": db.scalar(select(func.count(Media.id))) or 0,
        "users": db.scalar(select(func.count(User.id))) or 0,
    }
