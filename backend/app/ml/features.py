from app.schemas.patient import PatientCreate


HIGH_RISK_SYMPTOMS = {
    "chest pain",
    "shortness of breath",
    "confusion",
    "blue lips",
    "severe headache",
    "fainting",
    "persistent vomiting",
}


def symptom_burden(symptoms: list[str]) -> float:
    normalized = {symptom.lower().strip() for symptom in symptoms}
    high_risk_hits = len(normalized.intersection(HIGH_RISK_SYMPTOMS))
    return min(1.0, (len(symptoms) * 0.08) + (high_risk_hits * 0.18))


def heuristic_risk_score(patient: PatientCreate) -> float:
    normalized_symptoms = {symptom.lower().strip() for symptom in patient.symptoms}
    oxygen_risk = max(0, 96 - patient.oxygen) / 26
    bp_risk = max(0, patient.blood_pressure - 125) / 90
    sugar_low = max(0, 75 - patient.sugar) / 45
    sugar_high = max(0, patient.sugar - 145) / 220
    temp_risk = max(0, abs(patient.temperature - 98.6) - 1.0) / 7
    hr_risk = max(0, abs(patient.heart_rate - 78) - 22) / 90
    age_risk = max(0, patient.age - 45) / 65
    behavior_risk = float(patient.behavior_signals.get("stress", 0)) * 0.08

    weighted = (
        oxygen_risk * 0.28
        + bp_risk * 0.12
        + max(sugar_low, sugar_high) * 0.12
        + temp_risk * 0.10
        + hr_risk * 0.12
        + age_risk * 0.08
        + symptom_burden(patient.symptoms) * 0.22
        + behavior_risk
    )
    if patient.oxygen < 90:
        weighted += 0.22
    if "chest pain" in normalized_symptoms:
        weighted += 0.16
    if "shortness of breath" in normalized_symptoms:
        weighted += 0.12
    if patient.blood_pressure >= 160:
        weighted += 0.08
    if patient.sugar >= 200 or patient.sugar < 60:
        weighted += 0.06
    if patient.heart_rate >= 110:
        weighted += 0.05
    if patient.temperature >= 100.4:
        weighted += 0.04
    return round(max(0, min(1, weighted)), 3)


def severity_from_score(score: float) -> str:
    if score >= 0.82:
        return "critical"
    if score >= 0.62:
        return "high"
    if score >= 0.36:
        return "moderate"
    return "low"


def emergency_level_from_score(score: float) -> str:
    if score >= 0.82:
        return "red"
    if score >= 0.62:
        return "orange"
    if score >= 0.36:
        return "yellow"
    return "green"
