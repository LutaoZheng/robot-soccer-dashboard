from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.models import MatchStatistics
from app.state import simulator
from app.websocket import router as websocket_router


app = FastAPI(
    title="Robot Soccer Monitoring API",
    description="Backend API for the Robot Soccer real-time dashboard.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(websocket_router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/match/stats", response_model=MatchStatistics)
def get_match_statistics() -> MatchStatistics:
    return simulator.get_statistics()
