export function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function titleize(value: string): string {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char: string) => char.toUpperCase());
}

export function severityColor(severity: string): string {
  switch (severity) {
    case "critical":
      return "text-coral border-coral/40 bg-coral/10";
    case "high":
      return "text-signal border-signal/40 bg-signal/10";
    case "moderate":
      return "text-clinical border-clinical/40 bg-clinical/10";
    default:
      return "text-pulse border-pulse/40 bg-pulse/10";
  }
}

export function patientToInput<T extends { id?: number; disease_risk?: number; emergency_score?: number; severity?: string; created_at?: string; updated_at?: string }>(
  patient: T,
): Omit<T, "id" | "disease_risk" | "emergency_score" | "severity" | "created_at" | "updated_at"> {
  const { id, disease_risk, emergency_score, severity, created_at, updated_at, ...input } = patient;
  void id;
  void disease_risk;
  void emergency_score;
  void severity;
  void created_at;
  void updated_at;
  return input;
}
