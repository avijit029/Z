import json
from typing import Any

from fastapi import APIRouter, Depends
from pydantic import BaseModel, EmailStr, Field, field_validator
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Submission

router = APIRouter(prefix="/api", tags=["contact"])

MAX_META_BYTES = 10_000


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    email: EmailStr = Field(max_length=254)
    company: str | None = Field(default=None, max_length=200)
    message: str = Field(min_length=1, max_length=10_000)
    kind: str = Field(default="contact", pattern=r"^[a-z0-9_-]{1,32}$")
    meta: dict[str, Any] | None = None

    @field_validator("name", "company", "message")
    @classmethod
    def _strip(cls, v: str | None) -> str | None:
        return v.strip() if isinstance(v, str) else v

    @field_validator("meta")
    @classmethod
    def _meta_size(cls, v: dict | None) -> dict | None:
        if v is not None and len(json.dumps(v, default=str)) > MAX_META_BYTES:
            raise ValueError(f"meta must be at most {MAX_META_BYTES} bytes of JSON")
        return v


@router.post("/contact")
def create_contact(payload: ContactIn, db: Session = Depends(get_db)) -> dict:
    db.add(
        Submission(
            kind=payload.kind,
            name=payload.name,
            email=str(payload.email),
            company=payload.company or None,
            message=payload.message,
            meta=payload.meta,
        )
    )
    db.commit()
    return {"ok": True}
