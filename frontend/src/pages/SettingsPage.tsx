import { Database, KeyRound, ShieldCheck, UserRound } from "lucide-react";

import { PageHeader } from "../components/PageHeader";

export function SettingsPage(): JSX.Element {
  return (
    <>
      <PageHeader
        eyebrow="Settings"
        title="Governance and platform profile"
        description="Configure clinical safety thresholds, credential posture, data infrastructure, and audit controls for production deployment."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass-panel rounded-lg p-5">
          <div className="flex items-center gap-3">
            <UserRound className="h-5 w-5 text-pulse" aria-hidden="true" />
            <h2 className="text-xl font-semibold">Clinical Workspace</h2>
          </div>
          <div className="mt-5 grid gap-4">
            <SettingInput label="Organization" value="MedTwin Demo Hospital" />
            <SettingInput label="Role" value="Clinical AI Operator" />
            <SettingInput label="Region" value="ap-south-1 / HIPAA-ready architecture" />
          </div>
        </section>

        <section className="glass-panel rounded-lg p-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-pulse" aria-hidden="true" />
            <h2 className="text-xl font-semibold">Safety Thresholds</h2>
          </div>
          <div className="mt-5 space-y-5">
            <Threshold label="Human validation" value="62%" />
            <Threshold label="Emergency escalation" value="82%" />
            <Threshold label="Unsafe intervention block" value="90%" />
          </div>
        </section>

        <section className="glass-panel rounded-lg p-5">
          <div className="flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-signal" aria-hidden="true" />
            <h2 className="text-xl font-semibold">AI Credentials</h2>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">OpenAI keys stay server-side through FastAPI. The UI uses only authenticated API calls and never exposes model credentials.</p>
        </section>

        <section className="glass-panel rounded-lg p-5">
          <div className="flex items-center gap-3">
            <Database className="h-5 w-5 text-clinical" aria-hidden="true" />
            <h2 className="text-xl font-semibold">Data Layer</h2>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">PostgreSQL stores patient twins, alerts, users, and audit logs. Redis can be added for telemetry buffering and agent job queues.</p>
        </section>
      </div>
    </>
  );
}

function SettingInput({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <label>
      <span className="mb-2 block text-sm text-muted">{label}</span>
      <input readOnly value={value} className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-3 py-3 outline-none" />
    </label>
  );
}

function Threshold({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="mono">{value}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-pulse" style={{ width: value }} />
      </div>
    </div>
  );
}

