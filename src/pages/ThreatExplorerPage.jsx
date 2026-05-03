/**
 * pages/ThreatExplorerPage.jsx
 * Full CRUD interface — wraps ThreatTable in a page layout.
 */
import { useEffect } from "react";
import { Bug } from "lucide-react";
import { useThreats } from "../context/ThreatContext";
import { ThreatTable } from "../components/threats/ThreatTable";

export default function ThreatExplorerPage() {
  const { fetchThreats } = useThreats();

  // Simulate fetching data when page loads (like a real API call)
  useEffect(() => {
    fetchThreats();
  }, [fetchThreats]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Bug className="w-5 h-5 text-red-400" />
            <h1 className="font-display text-xl font-bold text-gray-100 tracking-wider">
              // THREAT EXPLORER
            </h1>
          </div>
          <p className="text-gray-600 text-xs font-mono mt-1 ml-8">
            Browse, search, filter, and manage all detected security threats
          </p>
        </div>
      </div>

      {/* Table component handles all CRUD logic internally */}
      <ThreatTable />
    </div>
  );
}
