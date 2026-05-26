from sqlalchemy.orm import Session

from app.models.alert import Alert
from app.models.patient import Patient
from app.schemas.dashboard import AlertRead
from app.schemas.prediction import PredictionResponse


def maybe_create_alert(db: Session, patient: Patient, prediction: PredictionResponse) -> Alert | None:
    if prediction.emergency_score < 0.62:
        return None

    priority = "critical" if prediction.emergency_score >= 0.82 else "high"
    recommendation = (
        "Immediate human-in-the-loop validation required. "
        f"AI triage detected {prediction.disease.replace('_', ' ')} with {prediction.confidence:.0%} confidence."
    )
    alert = db.query(Alert).filter(Alert.patient_id == patient.id, Alert.status == "open").first()
    if alert:
        alert.priority = priority
        alert.recommendation = recommendation
        db.commit()
        db.refresh(alert)
        return alert

    alert = Alert(patient_id=patient.id, priority=priority, recommendation=recommendation)
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert


def list_alerts(db: Session) -> list[AlertRead]:
    alerts = db.query(Alert).join(Patient).order_by(Alert.created_at.desc()).limit(30).all()
    return [
        AlertRead(
            id=alert.id,
            patient_id=alert.patient_id,
            patient_name=alert.patient.name,
            priority=alert.priority,
            status=alert.status,
            recommendation=alert.recommendation,
            created_at=alert.created_at.isoformat(),
        )
        for alert in alerts
    ]
