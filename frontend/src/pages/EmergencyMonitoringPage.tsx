import { BellRing, ShieldAlert, Siren } from "lucide-react";

import { AlertConsole } from "../components/AlertConsole";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { useMedTwin } from "../hooks/useMedTwin";
import { pct } from "../utils/format";

export function EmergencyMonitoringPage(): JSX.Element {
  const { dashboard } = useMedTwin();
  const critical = dashboard.alerts.filter((alert) => alert.priority === "critical").length;

  return (
    <>
      <PageHeader
        eyebrow="Emergency Monitoring"
        title="High-acuity command queue"
        description="Track triggered emergency alerts, severity states, intervention urgency, and human validation status across monitored patient twins."
      />

      <div className="grid metric-grid gap-4">
        <MetricCard label="Critical Alerts" value={`${critical}`} delta="red queue" icon={Siren} tone="coral" />
        <MetricCard label="Open Alerts" value={`${dashboard.alerts.length}`} delta="all priorities" icon={BellRing} tone="signal" />
        <MetricCard label="Population Risk" value={pct(dashboard.population_risk)} delta="live average" icon={ShieldAlert} tone="clinical" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <AlertConsole alerts={dashboard.alerts} />
        <section className="glass-panel rounded-lg p-5">
          <p className="text-xs font-semibold uppercase text-coral">Triage Board</p>
          <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-white/[0.04] text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Patient</th>
                  <th className="px-4 py-3 font-medium">Severity</th>
                  <th className="px-4 py-3 font-medium">Risk</th>
                  <th className="px-4 py-3 font-medium">Oxygen</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.patients.map((patient) => (
                  <tr key={patient.id} className="border-t border-white/10">
                    <td className="px-4 py-3 font-medium">{patient.name}</td>
                    <td className="px-4 py-3">
                      <StatusBadge value={patient.severity} />
                    </td>
                    <td className="mono px-4 py-3">{pct(patient.disease_risk)}</td>
                    <td className="mono px-4 py-3">{patient.oxygen}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
