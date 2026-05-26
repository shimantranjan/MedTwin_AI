import { Activity, Dna, HeartPulse } from "lucide-react";

import type { Patient } from "../types/domain";
import { pct } from "../utils/format";
import { StatusBadge } from "./StatusBadge";

interface PatientTwinOrbProps {
  patient: Patient;
}

export function PatientTwinOrb({ patient }: PatientTwinOrbProps): JSX.Element {
  return (
    <section className="glass-panel scanline rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-pulse">Live Digital Twin</p>
          <h2 className="mt-2 text-2xl font-semibold">{patient.name}</h2>
          <p className="mt-1 text-sm text-muted">
            {patient.age} yrs / {patient.gender} / {patient.medical_history || "No history entered"}
          </p>
        </div>
        <StatusBadge value={patient.severity} />
      </div>

      <div className="relative mx-auto mt-8 h-72 max-w-sm">
        <div className="twin-ring absolute inset-3 rounded-full border border-pulse/30" />
        <div className="twin-ring absolute inset-10 rounded-full border border-clinical/25 [animation-delay:450ms]" />
        <div className="absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 180 220" role="img" aria-label={`${patient.name} digital twin visualization`} className="h-64 w-56 drop-shadow-[0_0_35px_rgba(0,229,195,0.28)]">
            <defs>
              <linearGradient id="bodyGradient" x1="0" x2="1">
                <stop offset="0%" stopColor="#00e5c3" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#41b6ff" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#ff5c7a" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="42" r="28" fill="none" stroke="url(#bodyGradient)" strokeWidth="8" />
            <path d="M44 208c4-52 14-92 46-92s42 40 46 92" fill="none" stroke="url(#bodyGradient)" strokeWidth="11" strokeLinecap="round" />
            <path d="M32 120c24-18 43-27 58-27s34 9 58 27" fill="none" stroke="#eef7fb" strokeOpacity="0.36" strokeWidth="5" strokeLinecap="round" />
            <path d="M90 76v72" stroke="#00e5c3" strokeWidth="4" strokeLinecap="round" strokeDasharray="7 8" />
            <circle cx="90" cy="121" r="8" fill="#ff5c7a" />
          </svg>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <TwinStat icon={HeartPulse} label="HR" value={`${patient.heart_rate}`} />
        <TwinStat icon={Activity} label="O2" value={`${patient.oxygen}%`} />
        <TwinStat icon={Dna} label="Risk" value={pct(patient.disease_risk)} />
      </div>
    </section>
  );
}

function TwinStat({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }): JSX.Element {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3 text-center">
      <Icon className="mx-auto h-4 w-4 text-pulse" aria-hidden="true" />
      <div className="mt-2 text-xs text-muted">{label}</div>
      <div className="mono mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
