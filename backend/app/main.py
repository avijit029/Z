import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api import admin, contact, public
from app.config import CORS_ORIGINS, JWT_SECRET, MEDIA_DIR

log = logging.getLogger("app")

# Make sure the media directory exists before StaticFiles checks it.
MEDIA_DIR.mkdir(parents=True, exist_ok=True)


@asynccontextmanager
async def lifespan(_: FastAPI):
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    if not JWT_SECRET:
        log.warning("JWT_SECRET is not set: admin login will fail until it is configured")
    yield


app = FastAPI(title="Zinopha API", version="0.2.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"],
)


@app.middleware("http")
async def media_security_headers(request: Request, call_next):
    response = await call_next(request)
    if request.url.path.startswith("/media/"):
        # Uploaded SVG/PDF must never execute scripts on the API origin.
        response.headers["Content-Security-Policy"] = (
            "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox"
        )
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers.setdefault("Cache-Control", "public, max-age=31536000, immutable")
    return response


app.include_router(public.router)
app.include_router(contact.router)
app.include_router(admin.router)

app.mount("/media", StaticFiles(directory=MEDIA_DIR, check_dir=False), name="media")
