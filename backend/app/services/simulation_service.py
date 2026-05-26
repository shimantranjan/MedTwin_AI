from app.ml.features import heuristic_risk_score, severity_from_score
from app.schemas.patient import PatientCreate
from app.schemas.simulation import SimulationPoint, SimulationResponse


SCENARIO_MULTIPLIERS = {
    "oxygen_drop": 1.28,
    "delayed_treatment": 1.18,
    "medication_impact": 0.74,
    "disease_progression": 1.34,
    "icu_watch": 1.42,
}


def simulate_twin(patient: PatientCreate, scenario: str, hours: int, intervention_strength: float) -> SimulationResponse:
    baseline = heuristic_risk_score(patient)
    multiplier = SCENARIO_MULTIPLIERS.get(scenario, 1.12)
    intervention_effect = intervention_strength * (0.22 if scenario == "medication_impact" else 0.14)
    points: list[SimulationPoint] = []

    for hour in range(0, hours + 1, 6):
        progression = hour / max(hours, 1)
        oxygen_decay = progression * (6.5 if scenario in {"oxygen_drop", "icu_watch"} else 3.4)
        recovery = intervention_strength * progression * (5.2 if scenario == "medication_impact" else 2.0)
        oxygen = max(62, min(99, patient.oxygen - oxygen_decay + recovery))

        risk = baseline + (progression * 0.36 * multiplier) - (intervention_effect * progression)
        if oxygen < 90:
            risk += (90 - oxygen) * 0.018
        risk = round(max(0.02, min(0.99, risk)), 3)
        emergency = round(max(0.01, min(0.99, risk * 0.9 + max(0, 92 - oxygen) * 0.011)), 3)
        icu = round(max(0.01, min(0.96, emergency * 0.72 + (0.12 if scenario == "icu_watch" else 0))), 3)
        points.append(
            SimulationPoint(
                hour=hour,
                oxygen=round(oxygen, 1),
                risk=risk,
                emergency_likelihood=emergency,
                icu_probability=icu,
                severity=severity_from_score(risk),
            )
        )

    peak = max(point.risk for point in points)
    delta = round(points[-1].risk - baseline, 3)
    recommendation = _recommendation(scenario, peak, intervention_strength)
    return SimulationResponse(
        scenario=scenario,
        baseline_risk=baseline,
        projected_peak_risk=round(peak, 3),
        intervention_delta=delta,
        recommendation=recommendation,
        timeline=points,
    )


def _recommendation(scenario: str, peak: float, intervention_strength: float) -> str:
    if peak >= 0.82:
        return "Escalate immediately for clinician review, continuous telemetry, and emergency readiness."
    if scenario == "medication_impact" and intervention_strength > 0.5:
        return "Projected response is favorable; continue monitoring with clinician-approved medication plan."
    if peak >= 0.62:
        return "Activate high-acuity monitoring and validate intervention plan with a licensed clinician."
    return "Maintain proactive monitoring and repeat simulation if vitals trend outside baseline."

