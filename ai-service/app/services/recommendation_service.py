from typing import List
from ..schemas.schemas import SessionRecord, ActivityResponse

def recommend_next_activity(patient_id: str, recent_sessions: List[SessionRecord]) -> ActivityResponse:
    """
    Analyzes domain engagement balance across:
    - memory (Memory Match, Object Memory)
    - attention (Attention Game)
    - pattern (Pattern Recognition)
    - routine (Daily Routine Recall)
    Recommends under-exercised domain or supportive reinforcement.
    """
    domain_counts = {
        "memory": 0,
        "attention": 0,
        "pattern": 0,
        "routine": 0
    }
    domain_scores = {
        "memory": [],
        "attention": [],
        "pattern": [],
        "routine": []
    }

    game_domain_map = {
        "memory_match": "memory",
        "object_memory": "memory",
        "attention_game": "attention",
        "pattern_recognition": "pattern",
        "routine_recall": "routine"
    }

    for s in recent_sessions:
        dom = game_domain_map.get(s.gameType, "memory")
        domain_counts[dom] += 1
        domain_scores[dom].append(s.score)

    # Find domain with lowest count or lowest average performance
    target_domain = min(domain_counts, key=domain_counts.get)
    
    # Select appropriate game for domain
    domain_to_game = {
        "memory": "memory_match",
        "attention": "attention_game",
        "pattern": "pattern_recognition",
        "routine": "routine_recall"
    }
    
    selected_game = domain_to_game.get(target_domain, "memory_match")
    
    # Calculate recommended difficulty for target domain
    scores = domain_scores[target_domain]
    if scores and sum(scores) / len(scores) > 80:
        difficulty = "medium"
        reason = f"Excellent past response in {target_domain.capitalize()}; an engaging medium level is recommended to sustain stimulation."
    elif scores and sum(scores) / len(scores) < 60:
        difficulty = "easy"
        reason = f"Supportive activity in {target_domain.capitalize()} designed to build comfort and familiarity."
    else:
        difficulty = "easy"
        reason = f"Balanced cognitive routine: Engaging with {target_domain.capitalize()} promotes well-rounded mental vitality."

    return ActivityResponse(
        game=selected_game,
        difficulty=difficulty,
        reason=reason,
        targetDomain=target_domain,
        recommendedTimeMinutes=10
    )
