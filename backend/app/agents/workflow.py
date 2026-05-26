from __future__ import annotations

from app.agents.state import AgentTrace, MedTwinState
from app.schemas.patient import PatientCreate
from app.services.risk_service import predict_risk
from app.services.simulation_service import simulate_twin


def _append(state: MedTwinState, trace: AgentTrace) -> MedTwinState:
    state.setdefault("trace", []).append(trace)
    return state


def symptom_agent(state: MedTwinState) -> MedTwinState:
    patient = PatientCreate(**state["patient"])
    symptoms = patient.symptoms or ["no acute symptoms"]
    state["symptom_summary"] = ", ".join(symptoms)
    return _append(
        state,
        {
            "agent": "SymptomAgent",
            "status": "complete",
            "message": f"Normalized {len(symptoms)} symptom signals for twin context.",
            "confidence": 0.91,
        },
    )


def risk_analysis_agent(state: MedTwinState) -> MedTwinState:
    patient = PatientCreate(**state["patient"])
    prediction = predict_risk(patient)
    state["prediction"] = prediction.model_dump()
    return _append(
        state,
        {
            "agent": "RiskAnalysisAgent",
            "status": "complete",
            "message": f"Detected {prediction.severity} risk pattern: {prediction.disease.replace('_', ' ')}.",
            "confidence": prediction.confidence,
        },
    )


def simulation_agent(state: MedTwinState) -> MedTwinState:
    patient = PatientCreate(**state["patient"])
    prediction = state.get("prediction", {})
    scenario = "icu_watch" if prediction.get("emergency_score", 0) > 0.7 else "delayed_treatment"
    simulation = simulate_twin(patient, scenario, 72, 0.48)
    state["simulation"] = simulation.model_dump()
    return _append(
        state,
        {
            "agent": "SimulationAgent",
            "status": "complete",
            "message": f"Projected {scenario.replace('_', ' ')} through 72h horizon.",
            "confidence": 0.87,
        },
    )


def decision_agent(state: MedTwinState) -> MedTwinState:
    prediction = state.get("prediction", {})
    simulation = state.get("simulation", {})
    if prediction.get("emergency_score", 0) >= 0.82 or simulation.get("projected_peak_risk", 0) >= 0.82:
        decision = "Emergency escalation and bedside clinician validation."
    elif prediction.get("emergency_score", 0) >= 0.62:
        decision = "High-acuity monitoring with human-in-the-loop review."
    else:
        decision = "Continue digital twin monitoring and proactive preventive plan."
    state["decision"] = decision
    return _append(
        state,
        {"agent": "DecisionAgent", "status": "complete", "message": decision, "confidence": 0.84},
    )


def governance_agent(state: MedTwinState) -> MedTwinState:
    prediction = state.get("prediction", {})
    score = float(prediction.get("emergency_score", 0))
    state["governance"] = {
        "human_validation_required": score >= 0.62,
        "safe_recommendation": score < 0.82,
        "threshold": 0.62,
        "explainability": prediction.get("explanation", ""),
        "disclaimer": "Clinical decision support only. Not a replacement for licensed medical judgment.",
    }
    return _append(
        state,
        {
            "agent": "GovernanceAgent",
            "status": "complete",
            "message": "Applied safety thresholds, explainability, and intervention gates.",
            "confidence": 0.96,
        },
    )


def alert_agent(state: MedTwinState) -> MedTwinState:
    prediction = state.get("prediction", {})
    score = float(prediction.get("emergency_score", 0))
    priority = "critical" if score >= 0.82 else "high" if score >= 0.62 else "watch"
    state["alert"] = {
        "triggered": score >= 0.62,
        "priority": priority,
        "recommendation": state.get("decision", "Continue monitoring."),
    }
    return _append(
        state,
        {"agent": "AlertAgent", "status": "complete", "message": f"Alert priority: {priority}.", "confidence": 0.93},
    )


SEQUENTIAL_AGENTS = [
    symptom_agent,
    risk_analysis_agent,
    simulation_agent,
    decision_agent,
    governance_agent,
    alert_agent,
]


def run_agentic_workflow(patient: PatientCreate) -> MedTwinState:
    initial_state: MedTwinState = {"patient": patient.model_dump(), "trace": []}
    try:
        from langgraph.graph import END, StateGraph

        graph = StateGraph(MedTwinState)
        graph.add_node("symptoms", symptom_agent)
        graph.add_node("risk", risk_analysis_agent)
        graph.add_node("simulation", simulation_agent)
        graph.add_node("decision", decision_agent)
        graph.add_node("governance", governance_agent)
        graph.add_node("alert", alert_agent)
        graph.set_entry_point("symptoms")
        graph.add_edge("symptoms", "risk")
        graph.add_edge("risk", "simulation")
        graph.add_edge("simulation", "decision")
        graph.add_edge("decision", "governance")
        graph.add_edge("governance", "alert")
        graph.add_edge("alert", END)
        return graph.compile().invoke(initial_state)
    except Exception:
        state = initial_state
        for agent in SEQUENTIAL_AGENTS:
            state = agent(state)
        return state

