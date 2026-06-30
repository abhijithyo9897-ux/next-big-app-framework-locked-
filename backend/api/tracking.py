from fastapi import APIRouter

router = APIRouter()

tracking_db = {
    "TRK-1001": {
        "status": "In Transit via Aerospace Drone",
        "current_location": "Zone 2: Nature Adaptation Biome Airspace",
        "eta_minutes": 14,
        "temperature_celsius": 4.2
    }
}

@router.get("/{tracking_id}")
def get_tracking(tracking_id: str):
    if tracking_id in tracking_db:
        return tracking_db[tracking_id]
    return {"error": "Tracking ID not found"}
