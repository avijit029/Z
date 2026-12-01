"""Form submissions inbox: list, update status, delete, CSV export."""

import csv
import io
import json
from datetime import datetime, timezone
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query, status
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy import Select, or_, select
from sqlalchemy.orm import Session

from app.auth import current_user, require_admin
from app.db import get_db
from app.models import Submission, User

router = APIRouter(tags=["admin: submissions"])

LIST_LIMIT = 500
EXPORT_LIMIT = 50_000

Status = Literal["new", "read", "archived"]


class SubmissionPatch(BaseModel):
    status: Status


def _filtered(status_: str | None, kind: str | None, q: str | None) -> Select:
    stmt = select(Submission)
    if status_:
        stmt = stmt.where(Submission.status == status_)
    if kind:
        stmt = stmt.where(Submission.kind == kind)
    if q and q.strip():
        like = f"%{q.strip()}%"
        stmt = stmt.where(
            or_(
                Submission.name.like(like),
                Submission.email.like(like),
                Submission.company.like(like),
                Submission.message.like(like),
            )
        )
    return stmt.order_by(Submission.created_at.desc(), Submission.id.desc())


@router.get("/submissions")
def list_submissions(
    status: Status | None = Query(default=None),
    kind: str | None = Query(default=None, max_length=32),
    q: str | None = Query(default=None, max_length=200),
    db: Session = Depends(get_db),
    _: User = Depends(current_user),
) -> list[dict]:
    rows = db.scalars(_filtered(status, kind, q).limit(LIST_LIMIT)).all()
    return [s.to_dict() for s in rows]


def _csv_safe(value: object) -> str:
    """Neutralise spreadsheet formula injection."""
    text = "" if value is None else str(value)
    if text[:1] in ("=", "+", "-", "@", "\t", "\r"):
        return "'" + text
    return text


@router.get("/submissions/export.csv")
def export_submissions(
    status: Status | None = Query(default=None),
    kind: str | None = Query(default=None, max_length=32),
    q: str | None = Query(default=None, max_length=200),
    db: Session = Depends(get_db),
    _: User = Depends(current_user),
) -> Response:
    rows = db.scalars(_filtered(status, kind, q).limit(EXPORT_LIMIT)).all()
    buf = io.StringIO()
    writer = csv.writer(buf)
    cols = ["id", "created_at", "kind", "status", "name", "email", "company", "message", "meta"]
    writer.writerow(cols)
    for s in rows:
        d = s.to_dict()
        d["meta"] = json.dumps(s.meta, ensure_ascii=False) if s.meta is not None else ""
        writer.writerow([_csv_safe(d[c]) for c in cols])
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    return Response(
        content="﻿" + buf.getvalue(),  # BOM so Excel detects UTF-8
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition": f'attachment; filename="submissions-{stamp}.csv"'},
    )


@router.patch("/submissions/{submission_id}")
def update_submission(
    submission_id: int,
    payload: SubmissionPatch,
    db: Session = Depends(get_db),
    _: User = Depends(current_user),
) -> dict:
    s = db.get(Submission, submission_id)
    if s is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Submission not found")
    s.status = payload.status
    db.commit()
    return s.to_dict()


@router.delete("/submissions/{submission_id}")
def delete_submission(
    submission_id: int, db: Session = Depends(get_db), _: User = Depends(require_admin)
) -> dict:
    s = db.get(Submission, submission_id)
    if s is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Submission not found")
    db.delete(s)
    db.commit()
    return {"ok": True}
