/**
 * components/ui/StatCard.jsx
 * A single metric card shown on the Dashboard.
 */
export function StatCard({ title, value, icon: Icon, color = "#00ff88", trend }) {
  return (
    <div
      className="bg-gray-900 border border-gray-800 rounded-lg p-5 relative overflow-hidden
                 hover:border-gray-700 transition-colors duration-300 animate-fade-in"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5 -translate-y-4 translate-x-4"
        style={{ backgroundColor: color }}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">{title}</p>
          <p className="text-3xl font-display font-bold mt-1" style={{ color }}>
            {value}
          </p>
          {trend && (
            <p className="text-xs font-mono mt-1 text-gray-600">{trend}</p>
          )}
        </div>
        {Icon && (
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: color + "18" }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
        )}
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-0.5 w-full opacity-40"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </div>
  );
}
