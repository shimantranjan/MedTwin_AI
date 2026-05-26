import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface MetricCardProps {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
  tone?: "pulse" | "clinical" | "signal" | "coral" | "violet";
}

const toneMap = {
  pulse: "text-pulse bg-pulse/10 border-pulse/25",
  clinical: "text-clinical bg-clinical/10 border-clinical/25",
  signal: "text-signal bg-signal/10 border-signal/25",
  coral: "text-coral bg-coral/10 border-coral/25",
  violet: "text-violet bg-violet/10 border-violet/25",
};

export function MetricCard({ label, value, delta, icon: Icon, tone = "pulse" }: MetricCardProps): JSX.Element {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-lg p-4"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className={`grid h-9 w-9 place-items-center rounded-lg border ${toneMap[tone]}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-3">
        <strong className="mono text-3xl font-semibold text-ink">{value}</strong>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-muted">{delta}</span>
      </div>
    </motion.section>
  );
}

