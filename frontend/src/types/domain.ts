export type Severity = "low" | "moderate" | "high" | "critical";
export type EmergencyLevel = "green" | "yellow" | "orange" | "red";

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  medical_history: string;
  symptoms: string[];
  oxygen: number;
  blood_pressure: number;
  sugar: number;
  temperature: number;
  heart_rate: number;
  behavior_signals: Record<string, number>;
  disease_risk: number;
  emergency_score: number;
  severity: Severity;
  created_at: string;
  updated_at: string;
}

export type PatientInput = Omit<Patient, "id" | "disease_risk" | "emergency_score" | "severity" | "created_at" | "updated_at">;

export interface DiseaseProbability {
  disease: string;
  probability: number;
}

export interface PredictionResponse {
  disease: string;
  confidence: number;
  severity: Severity;
  emergency_level: EmergencyLevel;
  emergency_score: number;
  disease_risk: number;
  explanation: string;
  probabilities: DiseaseProbability[];
  safety_flags: string[];
}

export interface SimulationPoint {
  hour: number;
  oxygen: number;
  risk: number;
  emergency_likelihood: number;
  icu_probability: number;
  severity: Severity;
}

export interface SimulationResponse {
  scenario: string;
  baseline_risk: number;
  projected_peak_risk: number;
  intervention_delta: number;
  recommendation: string;
  timeline: SimulationPoint[];
}

export interface Alert {
  id: number;
  patient_id: number;
  patient_name: string;
  priority: "watch" | "high" | "critical";
  status: string;
  recommendation: string;
  created_at: string;
}

export interface ActivityEvent {
  id: string;
  agent: string;
  status: string;
  message: string;
  timestamp: string;
}

export interface DashboardData {
  patients: Patient[];
  alerts: Alert[];
  activity: ActivityEvent[];
  population_risk: number;
  emergency_count: number;
  monitored_twins: number;
}

export interface AgentTrace {
  agent: string;
  status: string;
  message: string;
  confidence: number;
}

export interface WorkflowState {
  prediction: PredictionResponse;
  simulation: SimulationResponse;
  decision: string;
  governance: {
    human_validation_required: boolean;
    safe_recommendation: boolean;
    threshold: number;
    explainability: string;
    disclaimer: string;
  };
  alert: {
    triggered: boolean;
    priority: string;
    recommendation: string;
  };
  trace: AgentTrace[];
}

