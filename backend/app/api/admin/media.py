"""Media library: upload, list, edit alt text, delete."""

import secrets
from pathlib import Path

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth import current_user
from app.config import MEDIA_DIR, PUBLIC_API_URL
from app.db import get_db
from app.models import Media, User, iso

router = APIRouter(tags=["admin: media"])

MAX_UPLOAD_BYTES = 10 * 1024 * 1024
CHUNK = 1024 * 1024

# mime -> allowed extensions (first one is canonical)
ALLOWED: dict[str, tuple[str, ...]] = {
    "image/png": (".png",),
    "image/jpeg": (".jpg", ".jpeg"),
    "image/webp": (".webp",),
    "image/gif": (".gif",),
    "image/svg+xml": (".svg",),
    "application/pdf": (".pdf",),
}


def _sniff_ok(mime: str, head: bytes) -> bool:
    """Cheap magic-byte check so the declared type matches the content."""
    if mime == "image/png":
        return head.startswith(b"\x89PNG\r\n\x1a\n")
    if mime == "image/jpeg":
        return head.startswith(b"\xff\xd8\xff")
    if mime == "image/gif":
        return head[:6] in (b"GIF87a", b"GIF89a")
    if mime == "image/webp":
        return head[:4] == b"RIFF" and head[8:12] == b"WEBP"
    if mime == "application/pdf":
        return head.startswith(b"%PDF-")
    if mime == "image/svg+xml":
        return b"<svg" in head.lower()
    return False


def _to_dict(m: Media) -> dict:
    return {
        "id": m.id,
        "url": f"{PUBLIC_API_URL}/media/{m.filename}",
        "filename": m.filename,
        "original_name": m.original_name,
        "mime": m.mime,
        "size": m.size,
        "alt": m.alt,
        "created_at": iso(m.created_at),
    }


class MediaPatch(BaseModel):
    alt: str = Field(max_length=255)


@router.get("/media")
def list_media(db: Session = Depends(get_db), _: User = Depends(current_user)) -> list[dict]:
    items = db.scalars(select(Media).order_by(Media.created_at.desc(), Media.id.desc())).all()
    return [_to_dict(m) for m in items]


@router.post("/media", status_code=status.HTTP_201_CREATED)
async def upload_media(
    file: UploadFile = File(...),
    alt: str = Form(default="", max_length=255),
    db: Session = Depends(get_db),
    user: User = Depends(current_user),
) -> dict:
    mime = (file.content_type or "").split(";")[0].strip().lower()
    if mime not in ALLOWED:
        raise HTTPException(
            status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            "Unsupported file type. Allowed: PNG, JPEG, WebP, GIF, SVG, PDF",
        )
    original = Path(file.filename or "upload").name[:255]
    ext = Path(original).suffix.lower()
    if ext not in ALLOWED[mime]:
        ext = ALLOWED[mime][0]

    MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    stored = f"{secrets.token_hex(16)}{ext}"
    dest = MEDIA_DIR / stored
    size = 0
    head = b""
    try:
        with dest.open("wb") as out:
            while chunk := await file.read(CHUNK):
                if not head:
                    head = chunk[:1024]
                size += len(chunk)
                if size > MAX_UPLOAD_BYTES:
                    raise HTTPException(
                        status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, "File exceeds 10 MB limit"
                    )
                out.write(chunk)
        if size == 0:
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "Empty file")
        if not _sniff_ok(mime, head):
            raise HTTPException(
                status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, "File content does not match its type"
            )
        m = Media(
            filename=stored,
            original_name=original,
            mime=mime,
            size=size,
            alt=alt.strip(),
            uploaded_by=user.id,
        )
        db.add(m)
        db.commit()
    except BaseException:
        dest.unlink(missing_ok=True)
        raise
    finally:
        await file.close()
    return _to_dict(m)


@router.patch("/media/{media_id}")
def update_media(
    media_id: int,
    payload: MediaPatch,
    db: Session = Depends(get_db),
    _: User = Depends(current_user),
) -> dict:
    m = db.get(Media, media_id)
    if m is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Media not found")
    m.alt = payload.alt.strip()
    db.commit()
    return _to_dict(m)


@router.delete("/media/{media_id}")
def delete_media(
    media_id: int, db: Session = Depends(get_db), _: User = Depends(current_user)
) -> dict:
    m = db.get(Media, media_id)
    if m is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Media not found")
    path = MEDIA_DIR / m.filename
    db.delete(m)
    db.commit()
    path.unlink(missing_ok=True)
    return {"ok": True}
