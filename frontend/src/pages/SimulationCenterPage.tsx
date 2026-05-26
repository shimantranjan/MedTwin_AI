import { useState } from "react";
import { Activity, Gauge, Pill, TimerReset } from "lucide-react";

import { PageHeader } from "../components/PageHeader";
import { SimulationChart } from "../components/SimulationChart";
import { useMedTwin } from "../hooks/useMedTwin";
import { pct } from "../utils/format";

const scenarios = [
  { id: "oxygen_drop", label: "Oxygen Drop", icon: Activity },
  { id: "delayed_treatment", label: "Delayed Treatment", icon: TimerReset },
  { id: "medication_impact", label: "Medication Impact", icon: Pill },
  { id: "icu_watch", label: "ICU Probability", icon: Gauge },
];

export function SimulationCenterPage(): JSX.Element {
  const { simulation, selectedPatient, runSimulation, loading } = useMedTwin();
  const [scenario, setScenario] = useState("delayed_treatment");
  const [strength, setStrength] = useState(0.5);

  return (
    <>
      <PageHeader
        eyebrow="Simulation Center"
        title="Future outcome projection"
        description="Simulate delayed care, oxygen deterioration, medication response, disease progression, and ICU escalation probability."
        action={
          <button type="button" onClick={() => runSimulation(scenario, strength)} className="rounded-lg bg-pulse px-4 py-3 text-sm font-semibold text-void shadow-glow">
            {loading ? "Simulating..." : "Run Simulation"}
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
        <section className="glass-panel rounded-lg p-5">
          <p className="text-xs font-semibold uppercase text-pulse">Scenario Control</p>
          <h2 className="mt-2 text-2xl font-semibold">{selectedPatient.name}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {scenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenario(item.id)}
                className={`flex items-center gap-3 rounded-lg border p-4 text-left transition ${
                  scenario === item.id ? "border-pulse/40 bg-pulse/10" : "border-white/10 bg-white/[0.035] hover:bg-white/[0.06]"
                }`}
              >
                <item.icon className="h-5 w-5 text-pulse" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <label className="mt-6 block">
            <span className="mb-3 flex items-center justify-between text-sm text-muted">
              Intervention strength
              <span className="mono text-ink">{pct(strength)}</span>
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={strength}
              onChange={(event) => setStrength(Number(event.target.value))}
              className="w-full accent-pulse"
            />
          </label>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <SimStat label="Baseline" value={pct(simulation.baseline_risk)} />
            <SimStat label="Peak Risk" value={pct(simulation.projected_peak_risk)} />
            <SimStat label="Delta" value={pct(Math.abs(simulation.intervention_delta))} />
            <SimStat label="Horizon" value="72h" />
          </div>
        </section>

        <SimulationChart simulation={simulation} />
      </div>
    </>
  );
}

function SimStat({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mono mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
