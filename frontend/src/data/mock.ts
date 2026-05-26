import type { DashboardData, Patient, PredictionResponse, SimulationResponse, WorkflowState } from "../types/domain";

export const demoPatients: Patient[] = [
  {
    id: 1,
    name: "Aarav Mehta",
    age: 62,
    gender: "male",
    medical_history: "Hypertension, Type 2 diabetes",
    symptoms: ["shortness of breath", "fatigue", "chest pain"],
    oxygen: 88,
    blood_pressure: 168,
    sugar: 214,
    temperature: 100.8,
    heart_rate: 112,
    behavior_signals: { stress: 0.7, sleep_quality: 0.42 },
    disease_risk: 0.84,
    emergency_score: 0.82,
    severity: "critical",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Maya Rao",
    age: 34,
    gender: "female",
    medical_history: "Asthma",
    symptoms: ["wheezing", "cough"],
    oxygen: 94,
    blood_pressure: 122,
    sugar: 104,
    temperature: 99.1,
    heart_rate: 92,
    behavior_signals: { stress: 0.38, sleep_quality: 0.71 },
    disease_risk: 0.38,
    emergency_score: 0.32,
    severity: "moderate",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Dev Kapoor",
    age: 47,
    gender: "male",
    medical_history: "No major chronic history",
    symptoms: ["fever", "persistent vomiting"],
    oxygen: 96,
    blood_pressure: 131,
    sugar: 128,
    temperature: 102.3,
    heart_rate: 105,
    behavior_signals: { stress: 0.51, sleep_quality: 0.5 },
    disease_risk: 0.56,
    emergency_score: 0.49,
    severity: "moderate",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const demoPrediction: PredictionResponse = {
  disease: "respiratory_distress",
  confidence: 0.88,
  severity: "critical",
  emergency_level: "red",
  emergency_score: 0.82,
  disease_risk: 0.87,
  explanation:
    "The model classified the leading risk as respiratory distress because oxygen saturation is below safe thresholds, symptoms include shortness of breath, and heart rate is elevated. Recommendations are gated by clinician validation.",
  probabilities: [
    { disease: "respiratory_distress", probability: 0.88 },
    { disease: "cardiometabolic_deterioration", probability: 0.62 },
    { disease: "sepsis_signal", probability: 0.31 },
    { disease: "stable_monitoring", probability: 0.08 },
  ],
  safety_flags: ["oxygen_below_safe_threshold", "human_in_the_loop_required"],
};

export const demoSimulation: SimulationResponse = {
  scenario: "delayed_treatment",
  baseline_risk: 0.84,
  projected_peak_risk: 0.94,
  intervention_delta: 0.1,
  recommendation: "Escalate immediately for clinician review, continuous telemetry, and emergency readiness.",
  timeline: Array.from({ length: 13 }, (_, index) => {
    const hour = index * 6;
    const risk = Math.min(0.96, 0.78 + index * 0.014);
    return {
      hour,
      oxygen: Number((88 - index * 0.42).toFixed(1)),
      risk: Number(risk.toFixed(2)),
      emergency_likelihood: Number(Math.min(0.96, risk + 0.04).toFixed(2)),
      icu_probability: Number(Math.min(0.9, risk * 0.74).toFixed(2)),
      severity: risk > 0.82 ? "critical" : "high",
    };
  }),
};

export const demoWorkflow: WorkflowState = {
  prediction: demoPrediction,
  simulation: demoSimulation,
  decision: "Emergency escalation and bedside clinician validation.",
  governance: {
    human_validation_required: true,
    safe_recommendation: false,
    threshold: 0.62,
    explainability: demoPrediction.explanation,
    disclaimer: "Clinical decision support only. Not a replacement for licensed medical judgment.",
  },
  alert: {
    triggered: true,
    priority: "critical",
    recommendation: "Emergency escalation and bedside clinician validation.",
  },
  trace: [
    { agent: "SymptomAgent", status: "complete", message: "Normalized symptom payload.", confidence: 0.91 },
    { agent: "RiskAnalysisAgent", status: "complete", message: "Detected critical respiratory risk.", confidence: 0.88 },
    { agent: "SimulationAgent", status: "complete", message: "Projected 72h delayed treatment trajectory.", confidence: 0.87 },
    { agent: "DecisionAgent", status: "complete", message: "Recommended escalation path.", confidence: 0.84 },
    { agent: "GovernanceAgent", status: "complete", message: "Applied validation gate.", confidence: 0.96 },
    { agent: "AlertAgent", status: "complete", message: "Alert priority: critical.", confidence: 0.93 },
  ],
};

export const demoDashboard: DashboardData = {
  patients: demoPatients,
  alerts: [
    {
      id: 1,
      patient_id: 1,
      patient_name: "Aarav Mehta",
      priority: "critical",
      status: "open",
      recommendation: "Immediate human-in-the-loop validation required. AI triage detected respiratory distress.",
      created_at: new Date().toISOString(),
    },
  ],
  activity: demoWorkflow.trace.map((event, index) => ({
    id: `evt-${index}`,
    agent: event.agent,
    status: event.status,
    message: event.message,
    timestamp: new Date(Date.now() - index * 64000).toISOString(),
  })),
  population_risk: 0.59,
  emergency_count: 1,
  monitored_twins: 3,
};

