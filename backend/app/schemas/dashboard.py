from pydantic import BaseModel

from app.schemas.patient import PatientRead


class AlertRead(BaseModel):
    id: int
    patient_id: int
    patient_name: str
    priority: str
    status: str
    recommendation: str
    created_at: str


class ActivityEvent(BaseModel):
    id: str
    agent: str
    status: str
    message: str
    timestamp: str


class DashboardResponse(BaseModel):
    patients: list[PatientRead]
    alerts: list[AlertRead]
    activity: list[ActivityEvent]
    population_risk: float
    emergency_count: int
    monitored_twins: int

