from fastapi import APIRouter
from pydantic import BaseModel
import uuid
import datetime

router = APIRouter()

class BookingRequest(BaseModel):
    client_id: str
    package: str

@router.post('/book')
def book_token(req: BookingRequest):
    return {
        'token_id': str(uuid.uuid4()),
        'window_number': 'W-102',
        'token_time': (datetime.datetime.now() + datetime.timedelta(hours=1)).isoformat(),
        'status': 'BOOKED'
    }

@router.get('/tracking/{order_id}')
def track_order(order_id: str):
    return {'order_id': order_id, 'status': 'IN_TRANSIT', 'delivery_system': 'Drone Network'}
