from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.agents.workflow import run_agentic_workflow
from app.core.security import create_access_token, hash_password, verify_password
from app.db.session import get_db
from app.models.audit_log import AuditLog
from app.models.patient import Patient
from app.models.user import User
from app.schemas.auth import LoginRequest, RegisterRequest, TokenResponse
from app.schemas.dashboard import ActivityEvent, DashboardResponse
from app.schemas.patient import PatientCreate, PatientRead
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.schemas.simulation import SimulationRequest, SimulationResponse
from app.services.alert_service import list_alerts
from app.services.alert_service import maybe_create_alert
from app.services.patient_service import create_patient, list_patients
from app.services.risk_service import predict_risk
from app.services.simulation_service import simulate_twin
from app.services.summary_service import generate_ai_summary

router = APIRouter()


@router.post("/auth/register", response_model=TokenResponse)
def register(payload: RegisterRequest, db: Session = Depends(get_db)) -> TokenResponse:
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")
    user = User(
        email=payload.email,
        full_name=payload.full_name,
        hashed_password=hash_password(payload.password),
        role=payload.role,
    )
    db.add(user)
    db.commit()
    token = create_access_token(user.email, {"role": user.role})
    return TokenResponse(access_token=token, full_name=user.full_name, role=user.role)


@router.post("/auth/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    token = create_access_token(user.email, {"role": user.role})
    return TokenResponse(access_token=token, full_name=user.full_name, role=user.role)


@router.post("/patient", response_model=PatientRead)
def create_patient_endpoint(payload: PatientCreate, db: Session = Depends(get_db)) -> PatientRead:
    patient = create_patient(db, payload)
    return PatientRead.model_validate(patient)


@router.get("/patients", response_model=list[PatientRead])
def get_patients(db: Session = Depends(get_db)) -> list[PatientRead]:
    return [PatientRead.model_validate(patient) for patient in list_patients(db)]


@router.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionRequest, db: Session = Depends(get_db)) -> PredictionResponse:
    prediction = predict_risk(payload)
    db.add(
        AuditLog(
            action="risk_prediction",
            decision=prediction.explanation,
            confidence=prediction.confidence,
            metadata_json=prediction.model_dump(),
        )
    )
    db.commit()
    return prediction


@router.post("/simulate", response_model=SimulationResponse)
def simulate(payload: SimulationRequest, db: Session = Depends(get_db)) -> SimulationResponse:
    simulation = simulate_twin(payload.patient, payload.scenario, payload.hours, payload.intervention_strength)
    db.add(
        AuditLog(
            action="digital_twin_simulation",
            decision=simulation.recommendation,
            confidence=1 - abs(simulation.intervention_delta),
            metadata_json=simulation.model_dump(),
        )
    )
    db.commit()
    return simulation


@router.post("/ai-summary")
async def ai_summary(payload: PatientCreate) -> dict:
    return await generate_ai_summary(payload)


@router.post("/workflow")
def workflow(payload: PatientCreate) -> dict:
    return run_agentic_workflow(payload)


@router.get("/alerts")
def alerts(db: Session = Depends(get_db)) -> list:
    return list_alerts(db)


@router.get("/dashboard", response_model=DashboardResponse)
def dashboard(db: Session = Depends(get_db)) -> DashboardResponse:
    _refresh_patient_scores(db)
    patients = [PatientRead.model_validate(patient) for patient in list_patients(db)]
    alerts_list = list_alerts(db)
    if not patients:
        patients = _demo_patients(db)
        alerts_list = list_alerts(db)

    population_risk = round(sum(patient.disease_risk for patient in patients) / max(len(patients), 1), 3)
    activity = [
        ActivityEvent(
            id=f"evt-{index}",
            agent=agent,
            status="complete",
            message=message,
            timestamp=datetime.utcnow().isoformat(),
        )
        for index, (agent, message) in enumerate(
            [
                ("SymptomAgent", "Ingested new telemetry packet from twin mesh."),
                ("RiskAnalysisAgent", "Updated cardiopulmonary risk lattice."),
                ("SimulationAgent", "Refreshed 72h intervention projection."),
                ("GovernanceAgent", "Verified confidence threshold and audit posture."),
            ]
        )
    ]

    return DashboardResponse(
        patients=patients,
        alerts=alerts_list,
        activity=activity,
        population_risk=population_risk,
        emergency_count=len([alert for alert in alerts_list if alert.priority in {"critical", "high"}]),
        monitored_twins=len(patients),
    )


def _demo_patients(db: Session) -> list[PatientRead]:
    samples = [
        PatientCreate(
            name="Aarav Mehta",
            age=62,
            gender="male",
            medical_history="Hypertension, Type 2 diabetes",
            symptoms=["shortness of breath", "fatigue", "chest pain"],
            oxygen=88,
            blood_pressure=168,
            sugar=214,
            temperature=100.8,
            heart_rate=112,
            behavior_signals={"stress": 0.7, "sleep_quality": 0.42},
        ),
        PatientCreate(
            name="Maya Rao",
            age=34,
            gender="female",
            medical_history="Asthma",
            symptoms=["wheezing", "cough"],
            oxygen=94,
            blood_pressure=122,
            sugar=104,
            temperature=99.1,
            heart_rate=92,
            behavior_signals={"stress": 0.38, "sleep_quality": 0.71},
        ),
        PatientCreate(
            name="Dev Kapoor",
            age=47,
            gender="male",
            medical_history="No major chronic history",
            symptoms=["fever", "persistent vomiting"],
            oxygen=96,
            blood_pressure=131,
            sugar=128,
            temperature=102.3,
            heart_rate=105,
            behavior_signals={"stress": 0.51, "sleep_quality": 0.5},
        ),
    ]
    created = [create_patient(db, sample) for sample in samples]
    return [PatientRead.model_validate(patient) for patient in created]


def _refresh_patient_scores(db: Session) -> None:
    patients = db.query(Patient).all()
    for patient in patients:
        payload = PatientCreate(
            name=patient.name,
            age=patient.age,
            gender=patient.gender,
            medical_history=patient.medical_history,
            symptoms=patient.symptoms,
            oxygen=patient.oxygen,
            blood_pressure=patient.blood_pressure,
            sugar=patient.sugar,
            temperature=patient.temperature,
            heart_rate=patient.heart_rate,
            behavior_signals=patient.behavior_signals,
        )
        prediction = predict_risk(payload)
        patient.disease_risk = prediction.disease_risk
        patient.emergency_score = prediction.emergency_score
        patient.severity = prediction.severity
        maybe_create_alert(db, patient, prediction)
    db.commit()
