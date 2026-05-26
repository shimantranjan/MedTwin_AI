import type { Patient } from "../types/domain";

interface RiskHeatmapProps {
  patients: Patient[];
}

export function RiskHeatmap({ patients }: RiskHeatmapProps): JSX.Element {
  return (
    <section className="glass-panel rounded-lg p-5">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase text-pulse">Population Risk</p>
        <h2 className="mt-1 text-xl font-semibold">Twin heatmap</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {patients.map((patient) => {
          const opacity = Math.max(0.16, patient.disease_risk);
          const background = patient.disease_risk > 0.75 ? `rgba(255,92,122,${opacity})` : patient.disease_risk > 0.45 ? `rgba(255,200,87,${opacity})` : `rgba(0,229,195,${opacity})`;
          return (
            <button
              key={patient.id}
              className="min-h-24 rounded-lg border border-white/10 p-3 text-left text-ink transition hover:scale-[1.02]"
              style={{ background }}
              type="button"
            >
              <span className="block text-sm font-semibold">{patient.name}</span>
              <span className="mono mt-4 block text-2xl font-semibold">{Math.round(patient.disease_risk * 100)}%</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
