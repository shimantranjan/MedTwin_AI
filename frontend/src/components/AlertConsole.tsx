import { BellRing, Siren } from "lucide-react";

import type { Alert } from "../types/domain";

interface AlertConsoleProps {
  alerts: Alert[];
}

export function AlertConsole({ alerts }: AlertConsoleProps): JSX.Element {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-coral">Emergency Monitoring</p>
          <h2 className="mt-1 text-xl font-semibold">Alert console</h2>
        </div>
        <Siren className="h-6 w-6 text-coral" aria-hidden="true" />
      </div>
      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm text-muted">No active emergency alerts.</div>
        ) : (
          alerts.map((alert) => (
            <article key={alert.id} className="rounded-lg border border-coral/20 bg-coral/10 p-4 shadow-danger">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BellRing className="h-4 w-4 text-coral" aria-hidden="true" />
                  <strong>{alert.patient_name}</strong>
                </div>
                <span className="rounded-full border border-coral/35 px-2.5 py-1 text-xs text-coral">{alert.priority}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{alert.recommendation}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

