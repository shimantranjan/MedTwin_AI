from sqlalchemy.orm import Session

from app.models.patient import Patient
from app.schemas.patient import PatientCreate
from app.services.alert_service import maybe_create_alert
from app.services.risk_service import predict_risk


def create_patient(db: Session, payload: PatientCreate) -> Patient:
    prediction = predict_risk(payload)
    patient = Patient(
        **payload.model_dump(),
        disease_risk=prediction.disease_risk,
        emergency_score=prediction.emergency_score,
        severity=prediction.severity,
    )
    db.add(patient)
    db.commit()
    db.refresh(patient)
    maybe_create_alert(db, patient, prediction)
    return patient


def list_patients(db: Session) -> list[Patient]:
    return db.query(Patient).order_by(Patient.updated_at.desc()).all()

