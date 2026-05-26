import { BrainCircuit, Play, ShieldCheck } from "lucide-react";

import { PageHeader } from "../components/PageHeader";
import { ReasoningPanel } from "../components/ReasoningPanel";
import { WorkflowTrace } from "../components/WorkflowTrace";
import { useMedTwin } from "../hooks/useMedTwin";

const stages = ["SymptomAgent", "RiskAnalysisAgent", "SimulationAgent", "DecisionAgent", "GovernanceAgent", "AlertAgent"];

export function AIWorkflowPage(): JSX.Element {
  const { workflow, prediction, loading, runAgentWorkflow } = useMedTwin();

  return (
    <>
      <PageHeader
        eyebrow="Agentic AI"
        title="Clinical agent orchestration"
        description="LangGraph workflow coordinates specialized agents through observation, analysis, simulation, decisioning, governance, and alerting."
        action={
          <button type="button" onClick={runAgentWorkflow} className="inline-flex items-center gap-2 rounded-lg bg-pulse px-4 py-3 text-sm font-semibold text-void shadow-glow">
            Run Workflow
            <Play className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      <section className="glass-panel mb-5 rounded-lg p-5">
        <div className="grid gap-3 md:grid-cols-6">
          {stages.map((stage, index) => (
            <div key={stage} className="relative rounded-lg border border-white/10 bg-white/[0.035] p-4">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-pulse/10 text-pulse">
                {index === 4 ? <ShieldCheck className="h-5 w-5" aria-hidden="true" /> : <BrainCircuit className="h-5 w-5" aria-hidden="true" />}
              </div>
              <div className="break-words text-sm font-semibold">{stage}</div>
              <div className="mono mt-2 text-xs text-muted">step {index + 1}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <WorkflowTrace trace={workflow.trace} loading={loading} />
        <ReasoningPanel prediction={prediction} workflow={workflow} />
      </div>
    </>
  );
}
