from fastapi import APIRouter

router = APIRouter()

@router.get('/posts')
def get_blogs():
    return [
        {'id': 1, 'title': 'The Continuum Spatial Environment', 'excerpt': 'Room-scale location-based stadium theater capsule...'},
        {'id': 2, 'title': 'Quantum Diamond Power Core', 'excerpt': 'A dive into the indestructible diamond-on-diamond quantum carbyne micro-cells...'}
    ]
