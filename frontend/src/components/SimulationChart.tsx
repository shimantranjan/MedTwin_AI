import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { SimulationResponse } from "../types/domain";

interface SimulationChartProps {
  simulation: SimulationResponse;
}

export function SimulationChart({ simulation }: SimulationChartProps): JSX.Element {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase text-clinical">Future Timeline</p>
          <h2 className="mt-1 text-xl font-semibold">Digital twin projection</h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-muted">{simulation.scenario.replace(/_/g, " ")}</span>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={simulation.timeline} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="risk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff5c7a" stopOpacity={0.42} />
                <stop offset="100%" stopColor="#ff5c7a" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="icu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffc857" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#ffc857" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fill: "#8fa3ad", fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: "#8fa3ad", fontSize: 12 }} tickLine={false} axisLine={false} domain={[0, 1]} />
            <Tooltip
              contentStyle={{
                background: "#0b1019",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 8,
                color: "#eef7fb",
              }}
            />
            <Legend />
            <Area type="monotone" dataKey="risk" name="Risk" stroke="#ff5c7a" fill="url(#risk)" strokeWidth={2} />
            <Area type="monotone" dataKey="emergency_likelihood" name="Emergency" stroke="#00e5c3" fill="rgba(0,229,195,0.08)" strokeWidth={2} />
            <Area type="monotone" dataKey="icu_probability" name="ICU" stroke="#ffc857" fill="url(#icu)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">{simulation.recommendation}</p>
    </section>
  );
}
