from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class Vitals(BaseModel):
    oxygen: float = Field(ge=40, le=100)
    blood_pressure: float = Field(ge=60, le=240)
    sugar: float = Field(ge=40, le=500)
    temperature: float = Field(ge=90, le=110)
    heart_rate: float = Field(ge=30, le=220)


class PatientCreate(Vitals):
    name: str = Field(min_length=2)
    age: int = Field(ge=0, le=120)
    gender: str
    medical_history: str = ""
    symptoms: list[str] = Field(default_factory=list)
    behavior_signals: dict = Field(default_factory=dict)


class PatientRead(PatientCreate):
    id: int
    disease_risk: float = 0
    emergency_score: float = 0
    severity: str = "low"
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

