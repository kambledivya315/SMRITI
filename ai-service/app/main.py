from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import logging

from .schemas.schemas import DifficultyRequest, DifficultyResponse, ActivityRequest, ActivityResponse
from .models.difficulty_model import difficulty_ml_engine
from .services.recommendation_service import recommend_next_activity

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("smriti-ai")

app = FastAPI(
    title="SMRITI AI Cognitive Care Engine",
    description="Adaptive difficulty, domain recommendation & engagement telemetry for elderly dementia support (SIH PS 26003)",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "service": "SMRITI AI Microservice",
        "status": "online",
        "version": "1.0.0",
        "disclaimer": "Non-diagnostic supportive cognitive platform"
    }

@app.get("/api/ai/health")
def health_check():
    return {
        "status": "healthy",
        "modelLoaded": True,
        "scikitLearnModel": "RandomForestClassifier",
        "endpoints": [
            "/api/ai/recommend-difficulty",
            "/api/ai/recommend-activity"
        ]
    }

@app.post("/api/ai/recommend-difficulty", response_model=DifficultyResponse)
def recommend_difficulty(req: DifficultyRequest):
    try:
        prediction = difficulty_ml_engine.predict_difficulty(
            score=req.score,
            accuracy=req.accuracy,
            response_time=req.responseTime,
            attempts=req.attempts,
            current_diff=req.currentDifficulty
        )
        return DifficultyResponse(
            recommendedDifficulty=prediction["recommendedDifficulty"],
            confidence=prediction["confidence"],
            reason=prediction["reason"],
            metricsAnalyzed={
                "score": req.score,
                "accuracy": req.accuracy,
                "responseTime": req.responseTime,
                "model": prediction.get("mlModel", "hybrid")
            }
        )
    except Exception as e:
        logger.error(f"Error evaluating difficulty: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/recommend-activity", response_model=ActivityResponse)
def get_recommended_activity(req: ActivityRequest):
    try:
        return recommend_next_activity(req.patientId, req.recentSessions)
    except Exception as e:
        logger.error(f"Error recommending activity: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
