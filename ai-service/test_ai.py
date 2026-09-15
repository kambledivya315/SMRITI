from app.models.difficulty_model import difficulty_ml_engine
from app.services.recommendation_service import recommend_next_activity
from app.schemas.schemas import SessionRecord

# Test 1: Difficulty prediction with Scikit-learn
print("=== TEST 1: Difficulty ML Model ===")
res1 = difficulty_ml_engine.predict_difficulty(score=88, accuracy=0.92, response_time=5.0, attempts=1, current_diff="easy")
print("High accuracy output:", res1)
assert res1["recommendedDifficulty"] in ["medium", "hard"]

res2 = difficulty_ml_engine.predict_difficulty(score=45, accuracy=0.45, response_time=18.0, attempts=4, current_diff="hard")
print("Low accuracy output:", res2)
assert res2["recommendedDifficulty"] in ["medium", "easy"]

# Test 2: Domain balancing activity recommendation
print("\n=== TEST 2: Domain Balancer ===")
sessions = [
    SessionRecord(gameType="memory_match", score=85, accuracy=0.9, responseTime=6.0, timestamp="2026-09-08T10:00:00Z"),
    SessionRecord(gameType="memory_match", score=82, accuracy=0.85, responseTime=7.0, timestamp="2026-09-09T10:00:00Z")
]
rec = recommend_next_activity("patient-anita-101", sessions)
print("Activity recommendation:", rec.model_dump())
assert rec.game in ["attention_game", "pattern_recognition", "routine_recall"]

print("\nALL AI MICROSERVICE TESTS PASSED SUCCESSFULLY!")
