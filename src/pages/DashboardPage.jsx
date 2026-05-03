/**
 * pages/DashboardPage.jsx
 * Main dashboard — stat cards + charts using Recharts + activity feed.
 */
import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend,
} from "recharts";
import { ShieldAlert, Activity, CheckCircle, TrendingUp } from "lucide-react";
import { useThreats } from "../context/ThreatContext";
import { StatCard }   from "../components/ui/StatCard";
import { SeverityBadge, StatusBadge } from "../components/ui/Badge";
import { formatDate } from "../utils/formatters";

// Recharts custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-xs font-mono">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

const PIE_COLORS = { high: "#ff4455", medium: "#ffcc00", low: "#00ff88" };

// Mock 30-day trend data (simulates historical API response)
const trendData = [
  { day: "Nov 5",  threats: 2, resolved: 1 },
  { day: "Nov 10", threats: 4, resolved: 2 },
  { day: "Nov 15", threats: 3, resolved: 3 },
  { day: "Nov 20", threats: 6, resolved: 4 },
  { day: "Nov 25", threats: 5, resolved: 5 },
  { day: "Nov 30", threats: 8, resolved: 6 },
  { day: "Dec 1",  threats: 5, resolved: 3 },
  { day: "Dec 3",  threats: 7, resolved: 4 },
  { day: "Dec 4",  threats: 4, resolved: 2 },
];

export default function DashboardPage() {
  const { threats, stats } = useThreats();

  // Bar chart: count by type
  const byType = useMemo(() => {
    const counts = {};
    threats.forEach((t) => {
      counts[t.type] = (counts[t.type] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 7);
  }, [threats]);

  // Pie chart: by severity
  const bySeverity = useMemo(() => {
    return ["high", "medium", "low"].map((s) => ({
      name: s.charAt(0).toUpperCase() + s.slice(1),
      value: threats.filter((t) => t.severity === s).length,
    }));
  }, [threats]);

  // Recent 5 threats for activity feed
  const recent = useMemo(() => [...threats].slice(0, 5), [threats]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page title */}
      <div>
        <h1 className="font-display text-xl font-bold text-gray-100 tracking-wider">
          // SECURITY OVERVIEW
        </h1>
        <p className="text-gray-600 text-xs font-mono mt-1">
          Real-time threat intelligence dashboard
        </p>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Threats"
          value={stats.total}
          icon={ShieldAlert}
          color="#00d4ff"
          trend="↑ 3 since last week"
        />
        <StatCard
          title="Critical (High)"
          value={stats.high}
          icon={TrendingUp}
          color="#ff4455"
          trend="Immediate attention needed"
        />
        <StatCard
          title="Active Threats"
          value={stats.active}
          icon={Activity}
          color="#ffcc00"
          trend="Under investigation"
        />
        <StatCard
          title="Resolved"
          value={stats.resolved}
          icon={CheckCircle}
          color="#00ff88"
          trend="Mitigated or closed"
        />
      </div>

      {/* ── CHARTS ROW ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar chart — threats by type */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h2 className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-4">
            Threats by Type
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byType} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 10, fontFamily: "monospace" }} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 10, fontFamily: "monospace" }} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="count" fill="#00ff88" radius={[3, 3, 0, 0]} name="Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart — severity breakdown */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h2 className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-4">
            Severity Breakdown
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={bySeverity}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {bySeverity.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={PIE_COLORS[entry.name.toLowerCase()]}
                    opacity={0.9}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => (
                  <span style={{ color: "#9ca3af", fontFamily: "monospace", fontSize: 11 }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── TREND LINE + ACTIVITY ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 30-day trend */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h2 className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-4">
            30-Day Threat Trend
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 10, fontFamily: "monospace" }} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 10, fontFamily: "monospace" }} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="threats"  stroke="#ff4455" strokeWidth={2} dot={{ r: 3, fill: "#ff4455" }} name="New" />
              <Line type="monotone" dataKey="resolved" stroke="#00ff88" strokeWidth={2} dot={{ r: 3, fill: "#00ff88" }} name="Resolved" />
              <Legend formatter={(value) => (
                <span style={{ color: "#9ca3af", fontFamily: "monospace", fontSize: 11 }}>{value}</span>
              )} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent activity feed */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
          <h2 className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recent.map((t) => (
              <div key={t.id} className="flex items-start gap-3 pb-3 border-b border-gray-800 last:border-0">
                <div className="flex-shrink-0 mt-0.5">
                  <SeverityBadge severity={t.severity} />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-300 text-xs font-mono leading-tight truncate">
                    {t.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={t.status} />
                    <span className="text-gray-700 text-[10px] font-mono">{formatDate(t.date)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
