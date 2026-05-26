# MedTwin AI

MedTwin AI is a production-style MVP for an autonomous healthcare intelligence platform powered by patient digital twins, predictive risk modeling, simulation, and agentic AI workflows.

It includes a React/Vite clinical command center, a FastAPI backend, SQLAlchemy models, PostgreSQL-ready persistence, XGBoost training pipeline, deterministic fallback inference, LangGraph-compatible orchestration, OpenAI summary integration, Docker Compose, and demo-ready documentation.

> Clinical safety note: this project is a clinical decision support prototype. It must not be used for diagnosis, treatment, or emergency care without licensed clinical validation, regulatory review, privacy review, and security hardening.

## Architecture

```text
medtwin-ai/
  frontend/
    src/
      api/                 Axios client and API wrappers
      components/          Reusable dashboard, chart, twin, alert, and workflow UI
      contexts/            MedTwin state orchestration and offline demo fallback
      data/                Demo telemetry and simulation fixtures
      layouts/             Console navigation shell
      pages/               Landing, auth, dashboard, twin, simulation, workflow, emergency, settings
      types/               Shared domain types
      utils/               Formatting helpers
  backend/
    app/
      agents/              Symptom, risk, simulation, decision, governance, alert workflow
      api/                 FastAPI routes
      core/                Settings and security helpers
      db/                  SQLAlchemy session/base
      ml/                  Feature engineering and inference
      models/              Patient, alert, audit, user tables
      schemas/             Pydantic request/response contracts
      services/            Business logic services
    scripts/
      train_model.py       Synthetic healthcare data and XGBoost training
  docs/
    ARCHITECTURE.md
    DEMO_FLOW.md
    PRESENTATION_STRATEGY.md
    SECURITY.md
```

## Core Workflows

```text
Patient telemetry + history + symptoms
  -> risk prediction
  -> digital twin simulation
  -> agent workflow
  -> governance threshold
  -> emergency alert
  -> audit log
```

Agents:

```text
SymptomAgent -> RiskAnalysisAgent -> SimulationAgent -> DecisionAgent -> GovernanceAgent -> AlertAgent
```

## Required APIs

The backend exposes the requested routes:

- `POST /patient`
- `GET /patients`
- `POST /predict`
- `POST /simulate`
- `POST /ai-summary`
- `GET /alerts`
- `GET /dashboard`

Additional MVP routes:

- `POST /auth/register`
- `POST /auth/login`
- `POST /workflow`
- `GET /health`

## Local Development

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python scripts/train_model.py
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Frontend:

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

Open:

- Frontend: `http://localhost:5173`
- Backend docs: `http://localhost:8000/docs`

The frontend has offline demo fallbacks, so the UI remains presentable even if the backend is not running.

## Docker

```bash
cp .env.example .env
docker compose up --build
```

Services:

- React/Vite: `http://localhost:5173`
- FastAPI: `http://localhost:8000`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

## ML Training Pipeline

`backend/scripts/train_model.py` creates a synthetic healthcare tabular dataset with:

- age
- gender
- oxygen
- blood pressure
- sugar
- temperature
- heart rate
- symptoms
- disease
- severity proxy through labels

It trains an XGBoost classifier inside a scikit-learn preprocessing pipeline and saves:

```text
backend/artifacts/model.pkl
backend/artifacts/synthetic_healthcare_dataset.csv
```

The API uses `model.pkl` when available and falls back to a transparent deterministic risk heuristic for hackathon reliability.

## OpenAI Integration

Set `OPENAI_API_KEY` and `OPENAI_MODEL` in `.env`. The backend keeps credentials server-side and uses OpenAI only in `POST /ai-summary`. If no key is configured, deterministic explainable summaries are returned.

## Production Best Practices

- Replace synthetic model data with validated, consented, representative datasets.
- Add Alembic migrations and environment-specific DB users.
- Use managed secrets instead of `.env` in production.
- Add request-level authorization for patient records and audit access.
- Introduce async task queues for telemetry ingestion and long simulations.
- Add model monitoring for drift, calibration, bias, latency, and alert precision.
- Add observability with structured logs, traces, metrics, and PHI-safe redaction.
- Run security scans, dependency checks, SAST, DAST, and container image scanning.

## Hackathon Demo Flow

1. Start on the landing page and open the clinical console.
2. Show the dashboard: monitored twins, population risk, emergency count, simulation chart.
3. Select a critical patient and point to vitals, risk gauge, and digital twin visualization.
4. Open Simulation Center and run delayed treatment vs medication impact.
5. Open AI Workflow and run the six-agent workflow.
6. Open Emergency Monitoring and show safety-gated alert escalation.
7. Close with the architecture: digital twin + ML + agents + governance.

## Suggested Pitch

"MedTwin AI is an autonomous healthcare intelligence operating system. It creates live patient digital twins, predicts deterioration risk, simulates treatment paths, and coordinates specialized AI agents under a governance layer so clinicians can act earlier, safer, and with more context."

