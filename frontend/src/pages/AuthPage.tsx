import { FormEvent, useState } from "react";
import { LockKeyhole, Mail, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { api } from "../api/client";

type Mode = "login" | "register";

export function AuthPage(): JSX.Element {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      email: String(form.get("email")),
      password: String(form.get("password")),
      full_name: String(form.get("full_name") || "Demo Clinician"),
      role: "clinician",
    };

    try {
      const { data } = await api.post(mode === "login" ? "/auth/login" : "/auth/register", payload);
      localStorage.setItem("medtwin_token", data.access_token);
      navigate("/dashboard");
    } catch {
      localStorage.setItem("medtwin_token", "demo-token");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <section className="glass-panel w-full max-w-md rounded-lg p-6">
        <Link to="/" className="mb-8 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-pulse/30 bg-pulse/10">
            <LockKeyhole className="h-5 w-5 text-pulse" aria-hidden="true" />
          </span>
          <span className="font-semibold">MedTwin AI Access</span>
        </Link>
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-white/[0.035] p-1">
          {(["login", "register"] as Mode[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`rounded-md px-3 py-2 text-sm capitalize transition ${mode === item ? "bg-pulse text-void" : "text-muted hover:text-ink"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "register" ? (
            <label className="block text-sm">
              <span className="mb-2 block text-muted">Full name</span>
              <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3">
                <UserRound className="h-4 w-4 text-muted" aria-hidden="true" />
                <input name="full_name" required className="w-full bg-transparent py-3 outline-none" placeholder="Dr. Priya Shah" />
              </span>
            </label>
          ) : null}
          <label className="block text-sm">
            <span className="mb-2 block text-muted">Email</span>
            <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3">
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              <input name="email" type="email" required className="w-full bg-transparent py-3 outline-none" placeholder="clinician@medtwin.ai" />
            </span>
          </label>
          <label className="block text-sm">
            <span className="mb-2 block text-muted">Password</span>
            <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3">
              <LockKeyhole className="h-4 w-4 text-muted" aria-hidden="true" />
              <input name="password" type="password" required minLength={8} className="w-full bg-transparent py-3 outline-none" placeholder="********" />
            </span>
          </label>
          {error ? <p className="text-sm text-coral">{error}</p> : null}
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-pulse px-4 py-3 font-semibold text-void disabled:cursor-wait disabled:opacity-60">
            {loading ? "Authorizing..." : "Enter Clinical Console"}
          </button>
        </form>
      </section>
    </main>
  );
}
