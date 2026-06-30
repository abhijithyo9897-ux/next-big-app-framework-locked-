from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class Theme(BaseModel):
    name: str

current_theme = {"name": "cool-slate-black"}

@router.get("/")
def get_theme():
    return current_theme

@router.post("/")
def set_theme(theme: Theme):
    current_theme["name"] = theme.name
    return current_theme
