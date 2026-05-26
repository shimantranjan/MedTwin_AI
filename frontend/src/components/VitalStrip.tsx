import { Droplet, HeartPulse, Thermometer, Waves, Zap } from "lucide-react";

import type { Patient } from "../types/domain";

interface VitalStripProps {
  patient: Patient;
}

export function VitalStrip({ patient }: VitalStripProps): JSX.Element {
  const vitals = [
    { label: "Oxygen", value: `${patient.oxygen}%`, icon: Waves, tone: "text-pulse" },
    { label: "Blood Pressure", value: `${patient.blood_pressure}`, icon: HeartPulse, tone: "text-coral" },
    { label: "Glucose", value: `${patient.sugar}`, icon: Droplet, tone: "text-signal" },
    { label: "Temperature", value: `${patient.temperature}F`, icon: Thermometer, tone: "text-clinical" },
    { label: "Heart Rate", value: `${patient.heart_rate}`, icon: Zap, tone: "text-violet" },
  ];

  return (
    <section className="glass-panel rounded-lg p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {vitals.map((vital) => (
          <div key={vital.label} className="rounded-lg border border-white/10 bg-white/[0.035] p-3">
            <div className="flex items-center gap-2 text-xs text-muted">
              <vital.icon className={`h-4 w-4 ${vital.tone}`} aria-hidden="true" />
              {vital.label}
            </div>
            <div className="mono mt-3 text-2xl font-semibold">{vital.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

