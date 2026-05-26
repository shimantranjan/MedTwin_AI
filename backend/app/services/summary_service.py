from app.core.config import settings
from app.schemas.patient import PatientCreate
from app.services.risk_service import predict_risk
from app.services.simulation_service import simulate_twin


async def generate_ai_summary(patient: PatientCreate) -> dict:
    prediction = predict_risk(patient)
    simulation = simulate_twin(patient, "delayed_treatment", 48, 0.45)

    fallback = {
        "summary": (
            f"Digital twin assessment indicates {prediction.severity} acuity with "
            f"{prediction.disease.replace('_', ' ')} as the leading pattern."
        ),
        "reasoning": prediction.explanation,
        "next_steps": [
            "Validate AI recommendation with a licensed clinician.",
            "Increase monitoring cadence if oxygen, temperature, or heart rate deteriorates.",
            "Use simulation center to compare treatment timing and intervention strength.",
        ],
        "simulation_impact": simulation.recommendation,
    }

    if not settings.openai_api_key:
        return fallback

    try:
        from openai import AsyncOpenAI

        client = AsyncOpenAI(api_key=settings.openai_api_key)
        response = await client.chat.completions.create(
            model=settings.openai_model,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are a clinical decision support assistant. Be concise, explainable, "
                        "and always require human clinical validation for medical decisions."
                    ),
                },
                {
                    "role": "user",
                    "content": (
                        f"Patient: {patient.model_dump()}\nPrediction: {prediction.model_dump()}\n"
                        f"Simulation: {simulation.model_dump()}\nReturn a concise executive clinical AI summary."
                    ),
                },
            ],
            temperature=0.2,
        )
        fallback["summary"] = response.choices[0].message.content or fallback["summary"]
    except Exception as exc:
        fallback["summary"] += f" OpenAI summary fallback active: {exc.__class__.__name__}."
    return fallback

