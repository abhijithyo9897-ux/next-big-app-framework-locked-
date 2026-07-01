from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class RegistrationData(BaseModel):
    client_name: str
    attendees: int
    service_profile: str

@router.post('/register')
def register_user(data: RegistrationData):
    return {'status': 'success', 'message': 'Client registered successfully'}
