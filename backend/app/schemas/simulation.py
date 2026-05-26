from pydantic import BaseModel, Field

from app.schemas.patient import PatientCreate


class SimulationRequest(BaseModel):
    patient: PatientCreate
    scenario: str = Field(default="delayed_treatment")
    hours: int = Field(default=72, ge=6, le=168)
    intervention_strength: float = Field(default=0.5, ge=0, le=1)


class SimulationPoint(BaseModel):
    hour: int
    oxygen: float
    risk: float
    emergency_likelihood: float
    icu_probability: float
    severity: str


class SimulationResponse(BaseModel):
    scenario: str
    baseline_risk: float
    projected_peak_risk: float
    intervention_delta: float
    recommendation: str
    timeline: list[SimulationPoint]

