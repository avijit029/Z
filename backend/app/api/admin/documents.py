"""Document CRUD, publishing workflow, ordering and revisions."""

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field, field_validator
from sqlalchemy import func, or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.api.public import SINGLETON_TYPE
from app.auth import current_user
from app.db import get_db
from app.models import Document, Revision, User, iso, utcnow
from app.revalidate import trigger_revalidate
from app.services import (
    TYPE_RE,
    add_revision,
    next_sort_order,
    validate_data,
    validate_slug,
)

router = APIRouter(tags=["admin: documents"])


# --- request bodies ----------------------------------------------------------

class DocumentCreate(BaseModel):
    type: str = Field(min_length=1, max_length=64)
    slug: str = Field(min_length=1, max_length=191)
    title: str = Field(min_length=1, max_length=255)
    data: Any
    sort_order: int | None = None

    @field_validator("type")
    @classmethod
    def _type(cls, v: str) -> str:
        if not TYPE_RE.match(v):
            raise ValueError("type must match ^[A-Za-z0-9][A-Za-z0-9_-]*$")
        return v

    @field_validator("slug")
    @classmethod
    def _slug(cls, v: str) -> str:
        return validate_slug(v)

    @field_validator("data")
    @classmethod
    def _data(cls, v: Any) -> Any:
        return validate_data(v)


class DocumentUpdate(BaseModel):
    slug: str | None = Field(default=None, min_length=1, max_length=191)
    title: str | None = Field(default=None, min_length=1, max_length=255)
    data: Any = None
    sort_order: int | None = None

    @field_validator("slug")
    @classmethod
    def _slug(cls, v: str | None) -> str | None:
        return None if v is None else validate_slug(v)

    @field_validator("data")
    @classmethod
    def _data(cls, v: Any) -> Any:
        return None if v is None else validate_data(v)


class ReorderIn(BaseModel):
    type: str = Field(min_length=1, max_length=64)
    ids: list[int] = Field(max_length=5000)


# --- helpers -----------------------------------------------------------------

def _get(db: Session, doc_id: int) -> Document:
    doc = db.get(Document, doc_id)
    if doc is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Document not found")
    return doc


def _slug_taken(db: Session, doc_type: str, slug: str, exclude_id: int | None = None) -> bool:
    q = select(Document.id).where(Document.type == doc_type, Document.slug == slug)
    if exclude_id is not None:
        q = q.where(Document.id != exclude_id)
    return db.scalar(q) is not None


def _conflict() -> HTTPException:
    return HTTPException(
        status.HTTP_409_CONFLICT, "A document with this type and slug already exists"
    )


def _commit(db: Session) -> None:
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise _conflict()


# --- list / read -------------------------------------------------------------

@router.get("/documents")
def list_documents(
    type: str | None = Query(default=None, max_length=64),
    db: Session = Depends(get_db),
    _: User = Depends(current_user),
) -> list[dict]:
    has_changes = or_(
        Document.published_data.is_(None), Document.data != Document.published_data
    ).label("has_changes")
    q = select(
        Document.id,
        Document.type,
        Document.slug,
        Document.title,
        Document.status,
        Document.sort_order,
        Document.updated_at,
        Document.published_at,
        has_changes,
    )
    if type:
        q = q.where(Document.type == type)
    q = q.order_by(Document.sort_order, Document.id)
    return [
        {
            "id": r.id,
            "type": r.type,
            "slug": r.slug,
            "title": r.title,
            "status": r.status,
            "sort_order": r.sort_order,
            "updated_at": iso(r.updated_at),
            "published_at": iso(r.published_at),
            "has_changes": bool(r.has_changes),
        }
        for r in db.execute(q)
    ]


# Declared before /documents/{doc_id} so "reorder" is not parsed as an id.
@router.put("/documents/reorder")
def reorder_documents(
    payload: ReorderIn, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    if len(set(payload.ids)) != len(payload.ids):
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Duplicate ids")
    docs = (
        db.scalars(select(Document).where(Document.id.in_(payload.ids))).all()
        if payload.ids
        else []
    )
    by_id = {d.id: d for d in docs}
    missing = [i for i in payload.ids if i not in by_id]
    if missing:
        raise HTTPException(status.HTTP_404_NOT_FOUND, f"Documents not found: {missing}")
    if any(d.type != payload.type for d in docs):
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST, "All ids must belong to the given type"
        )
    for index, doc_id in enumerate(payload.ids):
        doc = by_id[doc_id]
        if doc.sort_order != index:
            doc.sort_order = index
            doc.updated_by = user.id
    db.commit()
    trigger_revalidate()
    return {"ok": True}


@router.get("/documents/{doc_id}")
def get_document(
    doc_id: int, db: Session = Depends(get_db), _: User = Depends(current_user)
) -> dict:
    return _get(db, doc_id).full()


# --- create / update ---------------------------------------------------------

@router.post("/documents", status_code=status.HTTP_201_CREATED)
def create_document(
    payload: DocumentCreate, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    if _slug_taken(db, payload.type, payload.slug):
        raise _conflict()
    doc = Document(
        type=payload.type,
        slug=payload.slug,
        title=payload.title,
        data=payload.data,
        published_data=None,
        status="draft",
        sort_order=(
            payload.sort_order
            if payload.sort_order is not None
            else next_sort_order(db, payload.type)
        ),
        updated_by=user.id,
    )
    db.add(doc)
    try:
        db.flush()
    except IntegrityError:
        db.rollback()
        raise _conflict()
    add_revision(db, doc, "create", user.id)
    _commit(db)
    return doc.full()


@router.put("/documents/{doc_id}")
def update_document(
    doc_id: int,
    payload: DocumentUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(current_user),
) -> dict:
    doc = _get(db, doc_id)
    if payload.slug is not None and payload.slug != doc.slug:
        if _slug_taken(db, doc.type, payload.slug, exclude_id=doc.id):
            raise _conflict()
        doc.slug = payload.slug
    if payload.title is not None:
        doc.title = payload.title
    if payload.data is not None:
        doc.data = payload.data
    if payload.sort_order is not None:
        doc.sort_order = payload.sort_order
    doc.updated_by = user.id
    doc.updated_at = utcnow()
    add_revision(db, doc, "save", user.id)
    _commit(db)
    return doc.full()


# --- publishing workflow -----------------------------------------------------

@router.post("/documents/{doc_id}/publish")
def publish_document(
    doc_id: int, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    doc = _get(db, doc_id)
    now = utcnow()
    doc.published_data = doc.data
    doc.status = "published"
    doc.published_at = now
    doc.updated_at = now
    doc.updated_by = user.id
    add_revision(db, doc, "publish", user.id)
    db.commit()
    trigger_revalidate()
    return doc.full()


@router.post("/documents/{doc_id}/unpublish")
def unpublish_document(
    doc_id: int, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    doc = _get(db, doc_id)
    doc.published_data = None
    doc.status = "draft"
    doc.published_at = None
    doc.updated_at = utcnow()
    doc.updated_by = user.id
    db.commit()
    trigger_revalidate()
    return doc.full()


@router.post("/documents/{doc_id}/discard")
def discard_changes(
    doc_id: int, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    doc = _get(db, doc_id)
    if doc.published_data is None:
        raise HTTPException(
            status.HTTP_400_BAD_REQUEST, "Document has never been published"
        )
    doc.data = doc.published_data
    doc.updated_at = utcnow()
    doc.updated_by = user.id
    db.commit()
    return doc.full()


@router.post("/documents/{doc_id}/duplicate", status_code=status.HTTP_201_CREATED)
def duplicate_document(
    doc_id: int, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    src = _get(db, doc_id)
    base = f"{src.slug}-copy"[:180]
    slug, n = base, 2
    while _slug_taken(db, src.type, slug):
        slug = f"{base}-{n}"
        n += 1
    doc = Document(
        type=src.type,
        slug=slug,
        title=f"{src.title} (copy)"[:255],
        data=src.data,
        published_data=None,
        status="draft",
        sort_order=next_sort_order(db, src.type),
        updated_by=user.id,
    )
    db.add(doc)
    db.flush()
    add_revision(db, doc, "create", user.id)
    _commit(db)
    return doc.full()


@router.delete("/documents/{doc_id}")
def delete_document(
    doc_id: int, db: Session = Depends(get_db), user: User = Depends(current_user)
) -> dict:
    doc = _get(db, doc_id)
    if doc.type == SINGLETON_TYPE and user.role != "admin":
        raise HTTPException(
            status.HTTP_403_FORBIDDEN, "Only admins can delete singleton documents"
        )
    db.delete(doc)
    db.commit()
    trigger_revalidate()
    return {"ok": True}


# --- revisions ---------------------------------------------------------------

@router.get("/documents/{doc_id}/revisions")
def list_revisions(
    doc_id: int, db: Session = Depends(get_db), _: User = Depends(current_user)
) -> list[dict]:
    _get(db, doc_id)
    rows = db.execute(
        select(Revision.id, Revision.action, Revision.created_at, User.name)
        .outerjoin(User, User.id == Revision.user_id)
        .where(Revision.document_id == doc_id)
        .order_by(Revision.created_at.desc(), Revision.id.desc())
    ).all()
    return [
        {"id": r[0], "action": r[1], "created_at": iso(r[2]), "user_name": r[3]}
        for r in rows
    ]


@router.get("/revisions/{rev_id}")
def get_revision(
    rev_id: int, db: Session = Depends(get_db), _: User = Depends(current_user)
) -> dict:
    rev = db.get(Revision, rev_id)
    if rev is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Revision not found")
    return {
        "id": rev.id,
        "document_id": rev.document_id,
        "action": rev.action,
        "created_at": iso(rev.created_at),
        "user_id": rev.user_id,
        "user_name": rev.user.name if rev.user else None,
        "data": rev.data,
    }


@router.post("/documents/{doc_id}/restore/{rev_id}")
def restore_revision(
    doc_id: int,
    rev_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(current_user),
) -> dict:
    doc = _get(db, doc_id)
    rev = db.get(Revision, rev_id)
    if rev is None or rev.document_id != doc.id:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Revision not found")
    doc.data = rev.data
    doc.updated_at = utcnow()
    doc.updated_by = user.id
    add_revision(db, doc, "restore", user.id)
    db.commit()
    return doc.full()
