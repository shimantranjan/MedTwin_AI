from __future__ import annotations

from pathlib import Path
from typing import Any

import joblib
import pandas as pd

from app.core.config import settings
from app.ml.features import emergency_level_from_score, heuristic_risk_score, severity_from_score
from app.schemas.patient import PatientCreate
from app.schemas.prediction import DiseaseProbability, PredictionResponse


MODEL_PATH = settings.artifacts_dir / "model.pkl"
LABELS = ["cardiometabolic_deterioration", "respiratory_distress", "sepsis_signal", "stable_monitoring"]


class RiskPredictor:
    def __init__(self, model_path: Path = MODEL_PATH) -> None:
        self.model_path = model_path
        self.pipeline: Any | None = None
        self.labels = LABELS
        self.load()

    def load(self) -> None:
        if self.model_path.exists():
            bundle = joblib.load(self.model_path)
            self.pipeline = bundle.get("pipeline")
            self.labels = list(bundle.get("labels", LABELS))

    def predict(self, patient: PatientCreate) -> PredictionResponse:
        fallback_risk = heuristic_risk_score(patient)
        probabilities = self._predict_probabilities(patient, fallback_risk)
        top = max(probabilities, key=lambda item: item.probability)
        severity = severity_from_score(max(fallback_risk, top.probability * 0.86))
        emergency_score = round(max(fallback_risk, top.probability * 0.82), 3)
        flags = self._safety_flags(patient, emergency_score)

        return PredictionResponse(
            disease=top.disease,
            confidence=round(top.probability, 3),
            severity=severity,
            emergency_level=emergency_level_from_score(emergency_score),
            emergency_score=emergency_score,
            disease_risk=round(max(fallback_risk, top.probability), 3),
            explanation=self._explain(patient, top.disease, emergency_score),
            probabilities=probabilities,
            safety_flags=flags,
        )

    def _predict_probabilities(self, patient: PatientCreate, fallback_risk: float) -> list[DiseaseProbability]:
        if self.pipeline is not None:
            row = {
                "age": patient.age,
                "gender": patient.gender,
                "oxygen": patient.oxygen,
                "blood_pressure": patient.blood_pressure,
                "sugar": patient.sugar,
                "temperature": patient.temperature,
                "heart_rate": patient.heart_rate,
                "symptom_count": len(patient.symptoms),
                "symptoms": " ".join(patient.symptoms),
            }
            proba = self.pipeline.predict_proba(pd.DataFrame([row]))[0]
            return [
                DiseaseProbability(disease=label, probability=round(float(prob), 3))
                for label, prob in sorted(zip(self.labels, proba, strict=False), key=lambda item: item[1], reverse=True)
            ]

        respiratory = min(0.94, fallback_risk + max(0, 94 - patient.oxygen) / 55)
        cardio = min(0.91, fallback_risk + max(0, patient.blood_pressure - 135) / 180 + max(0, patient.sugar - 150) / 460)
        sepsis = min(0.88, fallback_risk + max(0, patient.temperature - 100.4) / 12 + len(patient.symptoms) * 0.015)
        stable = max(0.02, 1 - max(respiratory, cardio, sepsis))
        raw = {
            "respiratory_distress": respiratory,
            "cardiometabolic_deterioration": cardio,
            "sepsis_signal": sepsis,
            "stable_monitoring": stable,
        }
        return [
            DiseaseProbability(disease=disease, probability=round(score, 3))
            for disease, score in sorted(raw.items(), key=lambda item: item[1], reverse=True)
        ]

    @staticmethod
    def _safety_flags(patient: PatientCreate, emergency_score: float) -> list[str]:
        flags: list[str] = []
        if patient.oxygen < 90:
            flags.append("oxygen_below_safe_threshold")
        if patient.temperature >= 103:
            flags.append("hyperpyrexia_risk")
        if patient.blood_pressure >= 180:
            flags.append("hypertensive_crisis_screen")
        if emergency_score >= 0.62:
            flags.append("human_in_the_loop_required")
        return flags

    @staticmethod
    def _explain(patient: PatientCreate, disease: str, emergency_score: float) -> str:
        drivers = []
        if patient.oxygen < 94:
            drivers.append(f"oxygen saturation at {patient.oxygen}%")
        if patient.blood_pressure > 140:
            drivers.append(f"elevated systolic pressure at {patient.blood_pressure}")
        if patient.sugar > 160 or patient.sugar < 70:
            drivers.append(f"glucose anomaly at {patient.sugar} mg/dL")
        if abs(patient.temperature - 98.6) > 2:
            drivers.append(f"temperature deviation at {patient.temperature}F")
        if patient.symptoms:
            drivers.append(f"reported symptoms: {', '.join(patient.symptoms[:4])}")

        driver_text = "; ".join(drivers) if drivers else "vitals remain within expected operating ranges"
        return (
            f"The model classified the leading risk as {disease.replace('_', ' ')} because {driver_text}. "
            f"The emergency score is {emergency_score:.2f}, so recommendations are gated by clinical validation."
        )


predictor = RiskPredictor()
