"""Admin API (JWT protected), mounted under /api/admin."""

from fastapi import APIRouter

from app.api.admin import account, documents, media, submissions, users

router = APIRouter(prefix="/api/admin")
router.include_router(account.router)
router.include_router(documents.router)
router.include_router(media.router)
router.include_router(submissions.router)
router.include_router(users.router)
