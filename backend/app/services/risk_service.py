from app.ml.predictor import predictor
from app.schemas.patient import PatientCreate
from app.schemas.prediction import PredictionResponse


def predict_risk(patient: PatientCreate) -> PredictionResponse:
    return predictor.predict(patient)

