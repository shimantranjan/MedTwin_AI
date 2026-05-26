import { createContext } from "react";

import type { DashboardData, Patient, PatientInput, PredictionResponse, SimulationResponse, WorkflowState } from "../types/domain";

export interface MedTwinContextValue {
  dashboard: DashboardData;
  selectedPatient: Patient;
  prediction: PredictionResponse;
  simulation: SimulationResponse;
  workflow: WorkflowState;
  loading: boolean;
  setSelectedPatientId: (id: number) => void;
  refresh: () => Promise<void>;
  createPatient: (payload: PatientInput) => Promise<void>;
  runPrediction: () => Promise<void>;
  runSimulation: (scenario: string, interventionStrength: number) => Promise<void>;
  runAgentWorkflow: () => Promise<void>;
}

export const MedTwinContext = createContext<MedTwinContextValue | null>(null);

