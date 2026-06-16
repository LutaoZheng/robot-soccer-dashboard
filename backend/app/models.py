from typing import Literal

from pydantic import BaseModel


Team = Literal["blue", "red"]
Role = Literal["striker", "defender", "goalkeeper"]
Phase = Literal["playing"]


class RobotState(BaseModel):
    id: int
    team: Team
    role: Role
    x: float
    y: float
    vx: float
    vy: float
    battery: int


class BallState(BaseModel):
    x: float
    y: float
    vx: float
    vy: float


class ScoreState(BaseModel):
    blue: int
    red: int


class MatchState(BaseModel):
    time: int
    phase: Phase
    score: ScoreState


class MatchStatistics(BaseModel):
    robots_tracked: int
    average_battery: float
    ball_speed: float
    match_time: int
    score: ScoreState
    phase: Phase
