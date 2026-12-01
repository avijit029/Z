from fastapi import APIRouter
from pydantic import BaseModel, EmailStr

router = APIRouter(prefix="/api", tags=["contact"])


class ContactIn(BaseModel):
    name: str
    email: EmailStr
    company: str | None = None
    message: str


@router.post("/contact")
def create_contact(payload: ContactIn) -> dict:
    # TODO: save to a database or send an email
    return {"ok": True}
