import { ShieldAlert } from "lucide-react";

import { pct } from "../utils/format";

interface RiskGaugeProps {
  value: number;
  label?: string;
}

export function RiskGauge({ value, label = "Emergency Score" }: RiskGaugeProps): JSX.Element {
  const degrees = Math.min(360, Math.max(0, value * 360));

  return (
    <div className="glass-panel rounded-lg p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <ShieldAlert className="h-5 w-5 text-coral" aria-hidden="true" />
      </div>
      <div className="mx-auto mt-6 grid h-44 w-44 place-items-center rounded-full" style={{ background: `conic-gradient(#ff5c7a ${degrees}deg, rgba(255,255,255,0.08) 0deg)` }}>
        <div className="grid h-32 w-32 place-items-center rounded-full border border-white/10 bg-void">
          <div className="text-center">
            <div className="mono text-4xl font-semibold">{pct(value)}</div>
            <div className="mt-1 text-xs uppercase text-muted">risk load</div>
          </div>
        </div>
      </div>
    </div>
  );
}

