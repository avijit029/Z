from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import contact
from app.config import CORS_ORIGINS

app = FastAPI(title="Zinopha API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


app.include_router(contact.router)
