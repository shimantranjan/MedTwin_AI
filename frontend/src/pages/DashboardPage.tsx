import { Activity, BellRing, HeartPulse, UsersRound } from "lucide-react";

import { AlertConsole } from "../components/AlertConsole";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { PatientTwinOrb } from "../components/PatientTwinOrb";
import { ReasoningPanel } from "../components/ReasoningPanel";
import { RiskGauge } from "../components/RiskGauge";
import { RiskHeatmap } from "../components/RiskHeatmap";
import { SimulationChart } from "../components/SimulationChart";
import { VitalStrip } from "../components/VitalStrip";
import { WorkflowTrace } from "../components/WorkflowTrace";
import { useMedTwin } from "../hooks/useMedTwin";
import { pct } from "../utils/format";

export function DashboardPage(): JSX.Element {
  const { dashboard, selectedPatient, prediction, simulation, workflow, loading, setSelectedPatientId, runAgentWorkflow } = useMedTwin();

  return (
    <>
      <PageHeader
        eyebrow="Command Center"
        title="Autonomous patient twin operations"
        description="Monitor population risk, inspect digital twin telemetry, run clinical simulations, and review safety-gated agent decisions."
        action={
          <button type="button" onClick={runAgentWorkflow} className="inline-flex items-center gap-2 rounded-lg bg-pulse px-4 py-3 text-sm font-semibold text-void shadow-glow">
            Run Agents
            <Activity className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      <div className="grid metric-grid gap-4">
        <MetricCard label="Monitored Twins" value={`${dashboard.monitored_twins}`} delta="+ live mesh" icon={UsersRound} tone="pulse" />
        <MetricCard label="Population Risk" value={pct(dashboard.population_risk)} delta="weighted avg" icon={HeartPulse} tone="clinical" />
        <MetricCard label="Emergency Alerts" value={`${dashboard.emergency_count}`} delta="open queue" icon={BellRing} tone="coral" />
        <MetricCard label="AI Confidence" value={pct(prediction.confidence)} delta={prediction.severity} icon={Activity} tone="signal" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <VitalStrip patient={selectedPatient} />
          <SimulationChart simulation={simulation} />
          <ReasoningPanel prediction={prediction} workflow={workflow} />
        </div>
        <div className="space-y-5">
          <PatientTwinOrb patient={selectedPatient} />
          <RiskGauge value={selectedPatient.emergency_score} />
          <PatientSelector selectedId={selectedPatient.id} onSelect={setSelectedPatientId} />
          <WorkflowTrace trace={workflow.trace} loading={loading} />
          <AlertConsole alerts={dashboard.alerts} />
          <RiskHeatmap patients={dashboard.patients} />
        </div>
      </div>
    </>
  );
}

function PatientSelector({ selectedId, onSelect }: { selectedId: number; onSelect: (id: number) => void }): JSX.Element {
  const { dashboard } = useMedTwin();

  return (
    <section className="glass-panel rounded-lg p-5">
      <p className="text-xs font-semibold uppercase text-clinical">Patient Registry</p>
      <div className="mt-4 space-y-2">
        {dashboard.patients.map((patient) => (
          <button
            key={patient.id}
            type="button"
            onClick={() => onSelect(patient.id)}
            className={`w-full rounded-lg border p-3 text-left transition ${
              selectedId === patient.id ? "border-pulse/40 bg-pulse/10" : "border-white/10 bg-white/[0.035] hover:bg-white/[0.06]"
            }`}
          >
            <span className="block text-sm font-semibold">{patient.name}</span>
            <span className="mt-1 block text-xs text-muted">{patient.symptoms.join(", ") || "Telemetry monitoring"}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
