import random

def calculate_risk(text: str) -> dict:
    # Mock risk calculation logic
    # In a real app, this would use a proper model or heuristics
    
    keywords_high = ["terminate without cause", "indemnify", "unlimited liability", "arbitration only"]
    keywords_medium = ["auto-renewal", "non-compete", "jurisdiction"]
    
    score = 10
    rationale = []
    
    text_lower = text.lower()
    
    for kw in keywords_high:
        if kw in text_lower:
            score += 25
            rationale.append(f"Contains high-risk term: '{kw}'")
            
    for kw in keywords_medium:
        if kw in text_lower:
            score += 10
            rationale.append(f"Contains medium-risk term: '{kw}'")
            
    if score > 90: score = 90
    
    return {
        "score": score,
        "rationale": rationale
    }
