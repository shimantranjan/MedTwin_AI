from pydantic import BaseModel

from app.schemas.patient import PatientCreate


class PredictionRequest(PatientCreate):
    pass


class DiseaseProbability(BaseModel):
    disease: str
    probability: float


class PredictionResponse(BaseModel):
    disease: str
    confidence: float
    severity: str
    emergency_level: str
    emergency_score: float
    disease_risk: float
    explanation: str
    probabilities: list[DiseaseProbability]
    safety_flags: list[str]

