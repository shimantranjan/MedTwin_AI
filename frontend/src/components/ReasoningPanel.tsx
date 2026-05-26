import { BrainCircuit, ShieldCheck } from "lucide-react";

import type { PredictionResponse, WorkflowState } from "../types/domain";
import { titleize } from "../utils/format";

interface ReasoningPanelProps {
  prediction: PredictionResponse;
  workflow: WorkflowState;
}

export function ReasoningPanel({ prediction, workflow }: ReasoningPanelProps): JSX.Element {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-signal">AI Reasoning</p>
          <h2 className="mt-1 text-xl font-semibold">{titleize(prediction.disease)}</h2>
        </div>
        <BrainCircuit className="h-6 w-6 text-signal" aria-hidden="true" />
      </div>
      <p className="text-sm leading-6 text-muted">{prediction.explanation}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {prediction.probabilities.slice(0, 4).map((item) => (
          <div key={item.disease} className="rounded-lg border border-white/10 bg-white/[0.035] p-3">
            <div className="flex items-center justify-between text-sm">
              <span>{titleize(item.disease)}</span>
              <span className="mono text-muted">{Math.round(item.probability * 100)}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-pulse" style={{ width: `${Math.round(item.probability * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg border border-pulse/25 bg-pulse/10 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-pulse">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Governance Layer
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{workflow.governance.disclaimer}</p>
      </div>
    </section>
  );
}

