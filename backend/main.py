from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import users, tokens, tracking, blog, algorithms, theme

app = FastAPI(
    title="Bharat Next Big Elixir API",
    description="Backend for the Ayurvedic Ecosystem & Token Logistics",
    version="1.0.0"
)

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

@app.get("/")
def read_root():
    return {"message": "Welcome to Bharat Next Big Elixir API"}
