from typing import TypedDict


class AgentTrace(TypedDict):
    agent: str
    status: str
    message: str
    confidence: float


class MedTwinState(TypedDict, total=False):
    patient: dict
    symptom_summary: str
    prediction: dict
    simulation: dict
    decision: str
    governance: dict
    alert: dict
    trace: list[AgentTrace]

