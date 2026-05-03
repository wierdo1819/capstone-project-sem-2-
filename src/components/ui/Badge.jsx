/**
 * components/ui/Badge.jsx
 * Reusable badge for severity and threat type display.
 */
import { capitalize } from "../../utils/formatters";

export function SeverityBadge({ severity }) {
  const classMap = {
    high:   "badge-high",
    medium: "badge-medium",
    low:    "badge-low",
  };
  return (
    <span className={classMap[severity] || "badge-low"}>
      {capitalize(severity)}
    </span>
  );
}

export function TypeBadge({ type }) {
  return (
    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-blue-500 bg-opacity-10
                     text-blue-400 border border-blue-500 border-opacity-20">
      {capitalize(type)}
    </span>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    active:       "bg-red-500 bg-opacity-15 text-red-400 border-red-500",
    investigating:"bg-yellow-500 bg-opacity-15 text-yellow-400 border-yellow-500",
    contained:    "bg-cyan-500 bg-opacity-15 text-cyan-400 border-cyan-500",
    mitigated:    "bg-blue-500 bg-opacity-15 text-blue-400 border-blue-500",
    resolved:     "bg-green-500 bg-opacity-15 text-green-400 border-green-500",
  };
  return (
    <span className={`text-xs font-mono px-2 py-0.5 rounded-full border border-opacity-30
                      ${styles[status] || styles.resolved}`}>
      {capitalize(status)}
    </span>
  );
}
