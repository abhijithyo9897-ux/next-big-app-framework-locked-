from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, List
import uuid

router = APIRouter()

class Attendee(BaseModel):
    name: str
    relation: str
    age: int

class UserRegistration(BaseModel):
    client_name: str
    email: str
    phone: str
    dosha_baseline: Optional[str] = "Unknown"
    attendees: List[Attendee] = []

# Mock DB
users_db = {}

@router.post("/register")
def register_user(user: UserRegistration):
    user_id = str(uuid.uuid4())
    users_db[user_id] = user.model_dump()
    return {"status": "success", "user_id": user_id, "data": users_db[user_id]}

@router.get("/{user_id}")
def get_user(user_id: str):
    if user_id in users_db:
        return users_db[user_id]
    return {"error": "User not found"}
