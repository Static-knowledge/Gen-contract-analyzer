from app.models.schemas import ContractAnalysis, ClauseAnalysis, Riskmetrics
from app.services.risk_engine import calculate_risk
import uuid

def analyze_document(text: str, filename: str) -> ContractAnalysis:
    # 1. Segment text into clauses (Mock segmentation by paragraph)
    paragraphs = [p for p in text.split('\n\n') if len(p.strip()) > 50]
    
    clauses = []
    high_count = 0
    med_count = 0
    low_count = 0
    
    # 2. Analyze each clause
    for idx, p in enumerate(paragraphs):
        risk_data = calculate_risk(p)
        score = risk_data["score"]
        
        category = "General"
        if "liability" in p.lower(): category = "Liability"
        elif "terminate" in p.lower(): category = "Termination"
        elif "payment" in p.lower(): category = "Payment"
        
        if score >= 70: high_count += 1
        elif score >= 40: med_count += 1
        else: low_count += 1
        
        clauses.append(ClauseAnalysis(
            clause_id=str(uuid.uuid4()),
            original_text=p[:500], # Truuncate for demo
            plain_english=f"This clause discusses {category.lower()} terms. It implies that...",
            risk_score=score,
            risk_rationale=risk_data["rationale"],
            suggestion="Consider adding a cure period." if score > 50 else None,
            category=category
        ))
        
    # 3. Aggregate
    total_clauses = len(clauses) if len(clauses) > 0 else 1
    overall_score = sum([c.risk_score for c in clauses]) // total_clauses
    
    metrics = Riskmetrics(
        overall_score=overall_score,
        high_risk_count=high_count,
        medium_risk_count=med_count,
        low_risk_count=low_count,
        critical_hotspots=["Indemnity", "Termination"] if high_count > 0 else []
    )
    
    return ContractAnalysis(
        filename=filename,
        contract_type="Service Agreement", # Mock detection
        summary_text="This is a standard service agreement with some high-risk indemnity clauses.",
        risk_metrics=metrics,
        clauses=clauses
    )
