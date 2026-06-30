from fastapi import APIRouter
import time
import random
from pydantic import BaseModel

router = APIRouter()

class TokenRequest(BaseModel):
    user_id: str
    service_type: str
    items: list[str]

tokens_db = {}

@router.post("/generate")
def generate_token(request: TokenRequest):
    token_number = random.randint(1000, 9999)
    window_number = random.randint(1, 5)
    
    # Calculate collection time algorithmically based on items
    base_time_minutes = 15
    added_time = len(request.items) * 5
    collection_epoch = int(time.time()) + ((base_time_minutes + added_time) * 60)
    
    token_data = {
        "token_number": f"AYUR-{token_number}",
        "window": f"W-{window_number}",
        "collection_epoch": collection_epoch,
        "status": "Processing"
    }
    
    tokens_db[request.user_id] = token_data
    return token_data

@router.get("/status/{user_id}")
def check_token_status(user_id: str):
    return tokens_db.get(user_id, {"error": "No active token found"})
