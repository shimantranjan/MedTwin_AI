import { Activity, ArrowRight, BrainCircuit, ShieldCheck, Siren, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { PatientTwinOrb } from "../components/PatientTwinOrb";
import { SimulationChart } from "../components/SimulationChart";
import { demoPatients, demoSimulation } from "../data/mock";

export function LandingPage(): JSX.Element {
  return (
    <main className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between py-3" aria-label="Landing navigation">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-pulse/30 bg-pulse/10">
            <Stethoscope className="h-5 w-5 text-pulse" aria-hidden="true" />
          </span>
          <span className="font-semibold">MedTwin AI</span>
        </Link>
        <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-4 py-2 text-sm hover:bg-white/[0.1]">
          Launch Console
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>

      <section className="mx-auto grid min-h-[82vh] max-w-7xl items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold uppercase text-pulse">Autonomous Healthcare Intelligence</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-tight text-ink md:text-7xl">MedTwin AI</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A digital twin operating system for predicting patient risk, simulating outcomes, and coordinating AI agents under clinical governance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-lg bg-pulse px-5 py-3 font-semibold text-void shadow-glow">
              Open Dashboard
              <Activity className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/workflow" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-5 py-3 font-semibold">
              View Agents
              <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <LandingSignal icon={Siren} label="Emergency Score" value="82%" />
            <LandingSignal icon={ShieldCheck} label="Safety Gate" value="Active" />
            <LandingSignal icon={BrainCircuit} label="Agents" value="6" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12 }} className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <PatientTwinOrb patient={demoPatients[0]} />
          <SimulationChart simulation={demoSimulation} />
        </motion.div>
      </section>
    </main>
  );
}

function LandingSignal({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }): JSX.Element {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
      <Icon className="h-5 w-5 text-pulse" aria-hidden="true" />
      <div className="mt-4 text-sm text-muted">{label}</div>
      <div className="mono mt-1 text-2xl font-semibold">{value}</div>
    </div>
  );
}

