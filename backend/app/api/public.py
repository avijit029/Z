"""Public, unauthenticated endpoints: health and published site content."""

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.db import db_ok, get_db
from app.models import Document, iso

router = APIRouter(tags=["public"])

SINGLETON_TYPE = "singleton"


@router.get("/health")
def health() -> dict:
    return {"status": "ok", "db": db_ok()}


@router.get("/api/content")
def content(db: Session = Depends(get_db)) -> dict:
    docs = db.scalars(
        select(Document)
        .where(Document.published_data.is_not(None))
        .order_by(Document.type, Document.sort_order, Document.id)
    ).all()

    singletons: dict = {}
    collections: dict[str, list] = {}
    for d in docs:
        if d.published_data is None:  # JSON 'null' literal guard
            continue
        if d.type == SINGLETON_TYPE:
            singletons[d.slug] = d.published_data
        else:
            collections.setdefault(d.type, []).append(
                {
                    "slug": d.slug,
                    "title": d.title,
                    "sort_order": d.sort_order,
                    "data": d.published_data,
                }
            )

    latest = db.scalar(
        select(func.max(Document.published_at)).where(Document.published_data.is_not(None))
    )
    return {"singletons": singletons, "collections": collections, "updated_at": iso(latest)}
