import { Activity, BellRing, BrainCircuit, Dna, LayoutDashboard, Settings, Sparkles, Stethoscope } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/patient-twin", label: "Patient Twin", icon: Dna },
  { to: "/simulation", label: "Simulation", icon: Activity },
  { to: "/workflow", label: "AI Workflow", icon: BrainCircuit },
  { to: "/emergency", label: "Emergency", icon: BellRing },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function AppShell(): JSX.Element {
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-void/88 px-5 py-6 backdrop-blur-xl lg:block">
        <NavLink to="/dashboard" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg border border-pulse/30 bg-pulse/10 shadow-glow">
            <Stethoscope className="h-5 w-5 text-pulse" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-lg font-semibold">MedTwin AI</span>
            <span className="text-xs uppercase text-muted">Clinical Twin OS</span>
          </span>
        </NavLink>

        <nav className="mt-10 space-y-2" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition",
                  isActive ? "border border-pulse/30 bg-pulse/10 text-ink shadow-glow" : "text-muted hover:bg-white/5 hover:text-ink",
                ].join(" ")
              }
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-ink">
            <Sparkles className="h-4 w-4 text-signal" aria-hidden="true" />
            Autonomous Mode
          </div>
          <p className="mt-2 text-xs leading-5 text-muted">Observe -&gt; Analyze -&gt; Simulate -&gt; Decide -&gt; Alert</p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-void/86 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between">
          <NavLink to="/dashboard" className="flex items-center gap-2 font-semibold">
            <Stethoscope className="h-5 w-5 text-pulse" aria-hidden="true" />
            MedTwin AI
          </NavLink>
          <NavLink to="/emergency" className="rounded-lg border border-coral/30 bg-coral/10 p-2 text-coral" aria-label="Emergency monitoring">
            <BellRing className="h-5 w-5" aria-hidden="true" />
          </NavLink>
        </div>
      </header>

      <main className="lg:pl-72">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
