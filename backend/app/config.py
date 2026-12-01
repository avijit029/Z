"""Settings loaded from environment variables (and backend/.env if present)."""

import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent  # backend/
load_dotenv(BASE_DIR / ".env")

# Comma-separated list of frontend origins allowed to call the API
CORS_ORIGINS = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if o.strip()
]

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "mysql+pymysql://zinopha:change-me@127.0.0.1:3306/zinopha_cms?charset=utf8mb4",
)

JWT_SECRET = os.getenv("JWT_SECRET", "")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_HOURS = 12

_media = os.getenv("MEDIA_DIR", "").strip()
MEDIA_DIR = Path(_media).expanduser().resolve() if _media else BASE_DIR / "uploads"

PUBLIC_API_URL = os.getenv("PUBLIC_API_URL", "http://localhost:8000").rstrip("/")

FRONTEND_REVALIDATE_URL = os.getenv(
    "FRONTEND_REVALIDATE_URL", "http://localhost:3000/api/revalidate"
)
REVALIDATE_SECRET = os.getenv("REVALIDATE_SECRET", "")
