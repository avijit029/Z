"""Shared document helpers used by the admin API and the CLI."""

import json
import re
from typing import Any

from sqlalchemy import delete, func, select
from sqlalchemy.orm import Session

from app.models import Document, Revision

SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
TYPE_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]*$")
MAX_DATA_BYTES = 2 * 1024 * 1024
MAX_REVISIONS = 50


def validate_data(value: Any) -> Any:
    """Document data must be a JSON object or array no larger than 2 MB."""
    if not isinstance(value, (dict, list)):
        raise ValueError("data must be a JSON object or array")
    size = len(json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
    if size > MAX_DATA_BYTES:
        raise ValueError("data exceeds the 2 MB limit")
    return value


def validate_slug(value: str) -> str:
    if not SLUG_RE.match(value or ""):
        raise ValueError("slug must match ^[a-z0-9][a-z0-9-]*$")
    return value


def add_revision(db: Session, doc: Document, action: str, user_id: int | None) -> Revision:
    """Record a revision of the document's current draft and prune to the newest 50."""
    rev = Revision(document_id=doc.id, data=doc.data, action=action, user_id=user_id)
    db.add(rev)
    db.flush()
    stale = db.scalars(
        select(Revision.id)
        .where(Revision.document_id == doc.id)
        .order_by(Revision.created_at.desc(), Revision.id.desc())
        .offset(MAX_REVISIONS)
    ).all()
    if stale:
        db.execute(delete(Revision).where(Revision.id.in_(stale)))
    return rev


def next_sort_order(db: Session, doc_type: str) -> int:
    current = db.scalar(select(func.max(Document.sort_order)).where(Document.type == doc_type))
    return 0 if current is None else current + 1
