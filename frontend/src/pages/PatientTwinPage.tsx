import { FormEvent, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";

import { PageHeader } from "../components/PageHeader";
import { PatientTwinOrb } from "../components/PatientTwinOrb";
import { ReasoningPanel } from "../components/ReasoningPanel";
import { StatusBadge } from "../components/StatusBadge";
import { VitalStrip } from "../components/VitalStrip";
import { useMedTwin } from "../hooks/useMedTwin";

export function PatientTwinPage(): JSX.Element {
  const { dashboard, selectedPatient, setSelectedPatientId, createPatient, prediction, workflow, runPrediction, loading } = useMedTwin();
  const [symptoms, setSymptoms] = useState("shortness of breath, fatigue");

  async function handleCreate(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await createPatient({
      name: String(form.get("name")),
      age: Number(form.get("age")),
      gender: String(form.get("gender")),
      medical_history: String(form.get("medical_history")),
      symptoms: symptoms.split(",").map((item) => item.trim()).filter(Boolean),
      oxygen: Number(form.get("oxygen")),
      blood_pressure: Number(form.get("blood_pressure")),
      sugar: Number(form.get("sugar")),
      temperature: Number(form.get("temperature")),
      heart_rate: Number(form.get("heart_rate")),
      behavior_signals: { stress: Number(form.get("stress")), sleep_quality: 0.62 },
    });
  }

  return (
    <>
      <PageHeader
        eyebrow="Patient Digital Twin"
        title="Live virtual patient model"
        description="Create and inspect AI-powered patient twins with vitals, history, behavioral signals, risk scores, and explainable clinical intelligence."
        action={
          <button type="button" onClick={runPrediction} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-semibold">
            Refresh Risk
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <PatientTwinOrb patient={selectedPatient} />
          <VitalStrip patient={selectedPatient} />
          <section className="glass-panel rounded-lg p-5">
            <p className="text-xs font-semibold uppercase text-pulse">Twin Registry</p>
            <div className="mt-4 space-y-2">
              {dashboard.patients.map((patient) => (
                <button
                  key={patient.id}
                  type="button"
                  onClick={() => setSelectedPatientId(patient.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3 text-left hover:bg-white/[0.06]"
                >
                  <span>
                    <span className="block text-sm font-semibold">{patient.name}</span>
                    <span className="text-xs text-muted">{patient.medical_history || "No history entered"}</span>
                  </span>
                  <StatusBadge value={patient.severity} />
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="glass-panel rounded-lg p-5">
            <p className="text-xs font-semibold uppercase text-clinical">Create Twin</p>
            <form className="mt-5 grid gap-4 md:grid-cols-2" onSubmit={handleCreate}>
              <Field name="name" label="Name" defaultValue="Neha Sen" />
              <Field name="age" label="Age" defaultValue="58" type="number" />
              <Field name="gender" label="Gender" defaultValue="female" />
              <Field name="medical_history" label="History" defaultValue="COPD, hypertension" />
              <Field name="oxygen" label="Oxygen" defaultValue="91" type="number" />
              <Field name="blood_pressure" label="Blood Pressure" defaultValue="152" type="number" />
              <Field name="sugar" label="Glucose" defaultValue="172" type="number" />
              <Field name="temperature" label="Temperature" defaultValue="100.4" type="number" step="0.1" />
              <Field name="heart_rate" label="Heart Rate" defaultValue="108" type="number" />
              <Field name="stress" label="Stress Signal" defaultValue="0.67" type="number" step="0.01" />
              <label className="md:col-span-2">
                <span className="mb-2 block text-sm text-muted">Symptoms</span>
                <textarea
                  value={symptoms}
                  onChange={(event) => setSymptoms(event.target.value)}
                  className="min-h-24 w-full rounded-lg border border-white/10 bg-white/[0.035] px-3 py-3 outline-none"
                />
              </label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-pulse px-4 py-3 font-semibold text-void md:col-span-2">
                Create Patient Twin
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </section>
          <ReasoningPanel prediction={prediction} workflow={workflow} />
        </div>
      </div>
    </>
  );
}

function Field({ name, label, defaultValue, type = "text", step }: { name: string; label: string; defaultValue: string; type?: string; step?: string }): JSX.Element {
  return (
    <label>
      <span className="mb-2 block text-sm text-muted">{label}</span>
      <input name={name} type={type} step={step} defaultValue={defaultValue} className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-3 py-3 outline-none" />
    </label>
  );
}
