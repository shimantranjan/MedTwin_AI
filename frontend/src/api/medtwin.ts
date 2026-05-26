import { api } from "./client";
import { demoDashboard, demoPrediction, demoSimulation, demoWorkflow } from "../data/mock";
import type { DashboardData, Patient, PatientInput, PredictionResponse, SimulationResponse, WorkflowState } from "../types/domain";

export async function getDashboard(): Promise<DashboardData> {
  try {
    const { data } = await api.get<DashboardData>("/dashboard");
    return data;
  } catch {
    return demoDashboard;
  }
}

export async function createPatient(payload: PatientInput): Promise<Patient> {
  const { data } = await api.post<Patient>("/patient", payload);
  return data;
}

export async function predictRisk(payload: PatientInput): Promise<PredictionResponse> {
  try {
    const { data } = await api.post<PredictionResponse>("/predict", payload);
    return data;
  } catch {
    return demoPrediction;
  }
}

export async function simulateTwin(payload: PatientInput, scenario: string, hours = 72, interventionStrength = 0.5): Promise<SimulationResponse> {
  try {
    const { data } = await api.post<SimulationResponse>("/simulate", {
      patient: payload,
      scenario,
      hours,
      intervention_strength: interventionStrength,
    });
    return data;
  } catch {
    return demoSimulation;
  }
}

export async function runWorkflow(payload: PatientInput): Promise<WorkflowState> {
  try {
    const { data } = await api.post<WorkflowState>("/workflow", payload);
    return data;
  } catch {
    return demoWorkflow;
  }
}

export async function aiSummary(payload: PatientInput): Promise<Record<string, unknown>> {
  try {
    const { data } = await api.post<Record<string, unknown>>("/ai-summary", payload);
    return data;
  } catch {
    return {
      summary: demoPrediction.explanation,
      next_steps: ["Validate with clinician", "Continue telemetry", "Run intervention simulation"],
    };
  }
}

