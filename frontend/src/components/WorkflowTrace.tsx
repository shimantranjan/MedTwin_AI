import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

import type { AgentTrace } from "../types/domain";

interface WorkflowTraceProps {
  trace: AgentTrace[];
  loading?: boolean;
}

export function WorkflowTrace({ trace, loading = false }: WorkflowTraceProps): JSX.Element {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-violet">Agentic Workflow</p>
          <h2 className="mt-1 text-xl font-semibold">Observe -&gt; Analyze -&gt; Simulate -&gt; Decide -&gt; Alert</h2>
        </div>
        {loading ? <Loader2 className="h-5 w-5 animate-spin text-pulse" aria-label="Running" /> : null}
      </div>
      <div className="space-y-3">
        {trace.map((event, index) => (
          <motion.div
            key={`${event.agent}-${index}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3"
          >
            <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-pulse/10 text-pulse">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm">{event.agent}</strong>
                <span className="mono text-xs text-muted">{Math.round(event.confidence * 100)}%</span>
              </div>
              <p className="mt-1 text-sm leading-5 text-muted">{event.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
