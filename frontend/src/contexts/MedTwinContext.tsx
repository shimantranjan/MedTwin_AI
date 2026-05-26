import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { createPatient as createPatientApi, getDashboard, predictRisk, runWorkflow, simulateTwin } from "../api/medtwin";
import { demoDashboard, demoPrediction, demoSimulation, demoWorkflow } from "../data/mock";
import { MedTwinContext } from "./medTwinContextCore";
import type { DashboardData, Patient, PatientInput, PredictionResponse, SimulationResponse, WorkflowState } from "../types/domain";
import { patientToInput } from "../utils/format";

export function MedTwinProvider({ children }: { children: ReactNode }): JSX.Element {
  const [dashboard, setDashboard] = useState<DashboardData>(demoDashboard);
  const [selectedPatientId, setSelectedPatientId] = useState<number>(demoDashboard.patients[0].id);
  const [prediction, setPrediction] = useState<PredictionResponse>(demoPrediction);
  const [simulation, setSimulation] = useState<SimulationResponse>(demoSimulation);
  const [workflow, setWorkflow] = useState<WorkflowState>(demoWorkflow);
  const [loading, setLoading] = useState(false);

  const selectedPatient = useMemo(
    () => dashboard.patients.find((patient) => patient.id === selectedPatientId) ?? dashboard.patients[0],
    [dashboard.patients, selectedPatientId],
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await getDashboard();
    setDashboard(data);
    setSelectedPatientId((current) => data.patients.find((patient) => patient.id === current)?.id ?? data.patients[0]?.id ?? current);
    setLoading(false);
  }, []);

  const createPatient = useCallback(
    async (payload: PatientInput) => {
      setLoading(true);
      try {
        let created: Patient;
        try {
          created = await createPatientApi(payload);
        } catch {
          const risk = Math.max(
            0.08,
            Math.min(
              0.96,
              Math.max(0, 96 - payload.oxygen) / 30 +
                Math.max(0, payload.blood_pressure - 130) / 220 +
                Math.max(0, payload.sugar - 145) / 500 +
                Math.max(0, payload.temperature - 99.5) / 15 +
                payload.symptoms.length * 0.035,
            ),
          );
          created = {
            ...payload,
            id: Date.now(),
            disease_risk: Number(risk.toFixed(2)),
            emergency_score: Number(Math.min(0.96, risk * 0.92).toFixed(2)),
            severity: risk >= 0.82 ? "critical" : risk >= 0.62 ? "high" : risk >= 0.36 ? "moderate" : "low",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
        }
        setDashboard((current) => ({ ...current, patients: [created, ...current.patients] }));
        setSelectedPatientId(created.id);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const runPrediction = useCallback(async () => {
    setLoading(true);
    const response = await predictRisk(patientToInput(selectedPatient));
    setPrediction(response);
    setLoading(false);
  }, [selectedPatient]);

  const runSimulation = useCallback(
    async (scenario: string, interventionStrength: number) => {
      setLoading(true);
      const response = await simulateTwin(patientToInput(selectedPatient), scenario, 72, interventionStrength);
      setSimulation(response);
      setLoading(false);
    },
    [selectedPatient],
  );

  const runAgentWorkflow = useCallback(async () => {
    setLoading(true);
    const response = await runWorkflow(patientToInput(selectedPatient));
    setWorkflow(response);
    setPrediction(response.prediction);
    setSimulation(response.simulation);
    setLoading(false);
  }, [selectedPatient]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    void runPrediction();
    void runSimulation("delayed_treatment", 0.45);
    void runAgentWorkflow();
  }, [runAgentWorkflow, runPrediction, runSimulation]);

  const value = useMemo(
    () => ({
      dashboard,
      selectedPatient,
      prediction,
      simulation,
      workflow,
      loading,
      setSelectedPatientId,
      refresh,
      createPatient,
      runPrediction,
      runSimulation,
      runAgentWorkflow,
    }),
    [createPatient, dashboard, loading, prediction, refresh, runAgentWorkflow, runPrediction, runSimulation, selectedPatient, simulation, workflow],
  );

  return <MedTwinContext.Provider value={value}>{children}</MedTwinContext.Provider>;
}
