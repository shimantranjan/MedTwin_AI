import { severityColor } from "../utils/format";

interface StatusBadgeProps {
  value: string;
}

export function StatusBadge({ value }: StatusBadgeProps): JSX.Element {
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${severityColor(value)}`}>{value}</span>;
}

