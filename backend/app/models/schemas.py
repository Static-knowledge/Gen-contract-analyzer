from pydantic import BaseModel
from typing import List, Optional, Dict

class ClauseAnalysis(BaseModel):
    clause_id: str
    original_text: str
    plain_english: str
    risk_score: int # 1-100
    risk_rationale: List[str]
    suggestion: Optional[str] = None
    category: str

class Riskmetrics(BaseModel):
    overall_score: int
    high_risk_count: int
    medium_risk_count: int
    low_risk_count: int
    critical_hotspots: List[str]

class ContractAnalysis(BaseModel):
    filename: str
    contract_type: str
    summary_text: str
    risk_metrics: Riskmetrics
    clauses: List[ClauseAnalysis]

class UploadResponse(BaseModel):
    filename: str
    status: str
    analysis: Optional[ContractAnalysis] = None
