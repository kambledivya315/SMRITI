from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class DifficultyRequest(BaseModel):
    patientId: str = Field(..., description="Unique patient identifier")
    gameType: str = Field(..., description="Type of cognitive game played")
    score: float = Field(..., ge=0, le=100, description="Session score 0-100")
    accuracy: float = Field(..., ge=0, le=1.0, description="Session accuracy 0.0-1.0")
    responseTime: float = Field(..., ge=0, description="Average response time in seconds")
    attempts: int = Field(default=1, ge=1, description="Number of attempts or moves")
    currentDifficulty: str = Field(default="medium", description="easy, medium, hard")

class DifficultyResponse(BaseModel):
    recommendedDifficulty: str = Field(..., description="easy, medium, or hard")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Model prediction confidence")
    reason: str = Field(..., description="Explainable rationale for recommendation")
    metricsAnalyzed: Optional[Dict[str, Any]] = None

class SessionRecord(BaseModel):
    gameType: str
    score: float
    accuracy: float
    responseTime: float
    timestamp: str

class ActivityRequest(BaseModel):
    patientId: str
    recentSessions: List[SessionRecord] = []
    preferredLanguage: Optional[str] = "en"

class ActivityResponse(BaseModel):
    game: str
    difficulty: str
    reason: str
    targetDomain: str
    recommendedTimeMinutes: int = 10
