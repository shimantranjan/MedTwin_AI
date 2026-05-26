# Architecture

## System View

```text
React/Vite Clinical Console
  | Axios
  v
FastAPI API Gateway
  |-- Auth service
  |-- Patient service
  |-- Risk prediction service
  |-- Simulation service
  |-- Agentic workflow service
  |-- OpenAI summary service
  |-- Alert and audit services
  v
PostgreSQL
```

## Backend Modules

- `app/api/router.py`: HTTP contract and route composition.
- `app/models`: SQLAlchemy tables for users, patients, alerts, and audit logs.
- `app/schemas`: Pydantic validation and response models.
- `app/ml`: deterministic feature risk scoring plus optional trained model inference.
- `app/services`: business logic boundary for patient creation, alerts, simulation, summary, and risk.
- `app/agents`: LangGraph-compatible multi-agent state machine.

## Frontend Modules

- `src/contexts/MedTwinContext.tsx`: app data orchestration, loading states, API calls, and offline demo fallback.
- `src/components`: reusable UI primitives for metrics, charts, twin visualization, reasoning, alerts, and workflow trace.
- `src/pages`: product surfaces required by the MVP.
- `src/api`: backend client.

## Data Flow

```text
Create patient
  -> validate payload
  -> predict risk
  -> persist patient twin
  -> create alert if threshold crossed
  -> update dashboard

Run workflow
  -> SymptomAgent normalizes symptoms
  -> RiskAnalysisAgent predicts disease/risk
  -> SimulationAgent projects future state
  -> DecisionAgent selects escalation path
  -> GovernanceAgent applies safety gates
  -> AlertAgent emits priority decision
```

## Scalability Path

- Move telemetry ingestion to Kafka, Redis Streams, or cloud Pub/Sub.
- Run simulations and agent workflows as background jobs.
- Use feature store patterns for historical vitals and behavioral signals.
- Add model registry, model versioning, champion/challenger release, and monitoring.
- Add row-level access policies and tenant isolation for SaaS.

