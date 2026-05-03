/**
 * components/ui/EmptyState.jsx
 * Shown when a list has no items (after filtering or empty data).
 */
import { ShieldOff, AlertTriangle } from "lucide-react";

export function EmptyState({ title = "No results found", message = "Try adjusting your filters." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <ShieldOff className="w-12 h-12 text-gray-700 mb-4" />
      <p className="text-gray-400 font-mono font-semibold">{title}</p>
      <p className="text-gray-600 font-mono text-sm mt-1">{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <AlertTriangle className="w-12 h-12 text-red-500 mb-4" />
      <p className="text-red-400 font-mono font-semibold">Something went wrong</p>
      <p className="text-gray-500 font-mono text-sm mt-1 mb-4">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-ghost text-xs">
          ↺ Retry
        </button>
      )}
    </div>
  );
}
