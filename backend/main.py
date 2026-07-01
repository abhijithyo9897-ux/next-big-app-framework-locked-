from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from api import users, tokens, tracking, blog, algorithms, theme, cinema_users, cinema_tokens, cinema_blogs
from core.acoustic_vitruvian_engine import AcousticVitruvianEngine

app = FastAPI(
    title="Bharat Next Big Elixir API",
    description="Backend for the Ayurvedic Ecosystem & Token Logistics",
    version="1.0.0"
)

# Singleton engine instance for cinema
engine = AcousticVitruvianEngine()

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router, prefix="/api/users", tags=["Users & Registration"])
app.include_router(tokens.router, prefix="/api/tokens", tags=["Tokens & Center Access"])
app.include_router(tracking.router, prefix="/api/tracking", tags=["Delivery & Drone Tracking"])
app.include_router(blog.router, prefix="/api/blog", tags=["Ayurveda Knowledge Base"])
app.include_router(algorithms.router, prefix="/api/algorithms", tags=["Algorithms"])
app.include_router(theme.router, prefix="/api/theme", tags=["Theme"])
app.include_router(cinema_users.router, prefix="/api/cinema_users", tags=["Cinema Users"])
app.include_router(cinema_tokens.router, prefix="/api/cinema_tokens", tags=["Cinema Tokens"])
app.include_router(cinema_blogs.router, prefix="/api/cinema_blogs", tags=["Cinema Blogs"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Bharat Next Big Elixir API"}

@app.websocket("/ws/live")
async live_telemetry(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Broadcast engine state at Phi-rate (~618 Hz theoretical, practical 1.618s)
            state = engine.tick([])
            await websocket.send_json(state)
            await asyncio.sleep(1.618)
    except Exception as e:
        print(f"WebSocket closed: {e}")
