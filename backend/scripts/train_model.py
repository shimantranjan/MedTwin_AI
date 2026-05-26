from __future__ import annotations

import random
from pathlib import Path

import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from xgboost import XGBClassifier


ROOT = Path(__file__).resolve().parents[1]
ARTIFACTS = ROOT / "artifacts"
ARTIFACTS.mkdir(exist_ok=True)
LABELS = ["cardiometabolic_deterioration", "respiratory_distress", "sepsis_signal", "stable_monitoring"]


def make_row() -> dict:
    age = random.randint(18, 92)
    gender = random.choice(["male", "female", "other"])
    oxygen = random.gauss(95, 5)
    bp = random.gauss(128, 24)
    sugar = random.gauss(128, 46)
    temp = random.gauss(98.8, 1.8)
    hr = random.gauss(82, 22)
    symptoms_pool = ["fatigue", "cough", "fever", "shortness of breath", "chest pain", "confusion", "wheezing"]
    symptoms = random.sample(symptoms_pool, random.randint(0, 4))

    if oxygen < 90 or "shortness of breath" in symptoms:
        disease = "respiratory_distress"
    elif bp > 155 or sugar > 190 or "chest pain" in symptoms:
        disease = "cardiometabolic_deterioration"
    elif temp > 101 or "confusion" in symptoms:
        disease = "sepsis_signal"
    else:
        disease = "stable_monitoring"

    return {
        "age": age,
        "gender": gender,
        "oxygen": round(max(65, min(100, oxygen)), 1),
        "blood_pressure": round(max(80, min(220, bp)), 1),
        "sugar": round(max(55, min(380, sugar)), 1),
        "temperature": round(max(94, min(106, temp)), 1),
        "heart_rate": round(max(42, min(180, hr)), 1),
        "symptom_count": len(symptoms),
        "symptoms": " ".join(symptoms),
        "disease": disease,
    }


def main() -> None:
    random.seed(42)
    df = pd.DataFrame([make_row() for _ in range(4500)])
    df.to_csv(ARTIFACTS / "synthetic_healthcare_dataset.csv", index=False)

    x = df.drop(columns=["disease"])
    y = df["disease"].map({label: index for index, label in enumerate(LABELS)})
    x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.18, stratify=y, random_state=42)

    numeric = ["age", "oxygen", "blood_pressure", "sugar", "temperature", "heart_rate", "symptom_count"]
    categorical = ["gender"]
    text = "symptoms"

    preprocess = ColumnTransformer(
        transformers=[
            ("num", StandardScaler(), numeric),
            ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
            ("symptoms", TfidfVectorizer(max_features=36), text),
        ]
    )
    model = XGBClassifier(
        n_estimators=160,
        max_depth=4,
        learning_rate=0.08,
        subsample=0.9,
        colsample_bytree=0.9,
        objective="multi:softprob",
        eval_metric="mlogloss",
        random_state=42,
    )
    pipeline = Pipeline([("preprocess", preprocess), ("model", model)])
    pipeline.fit(x_train, y_train)
    print(classification_report(y_test, pipeline.predict(x_test), target_names=LABELS))
    joblib.dump({"pipeline": pipeline, "labels": LABELS}, ARTIFACTS / "model.pkl")
    print(f"Saved {ARTIFACTS / 'model.pkl'}")


if __name__ == "__main__":
    main()

