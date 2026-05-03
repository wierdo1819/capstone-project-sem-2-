/**
 * components/threats/ThreatTable.jsx
 * Displays threats with search, filter, pagination, and CRUD actions.
 */
import { useState, useMemo } from "react";
import { Search, Trash2, Pencil, Plus, RefreshCw } from "lucide-react";
import { useThreats } from "../../context/ThreatContext";
import { useDebounce } from "../../hooks/useDebounce";
import { formatDate } from "../../utils/formatters";
import { SeverityBadge, TypeBadge, StatusBadge } from "../ui/Badge";
import { ThreatForm } from "./ThreatForm";
import { EmptyState, ErrorState } from "../ui/EmptyState";
import { SkeletonTable } from "../ui/SkeletonLoader";

const PAGE_SIZE = 6;

export function ThreatTable() {
  const { threats, loading, error, deleteThreat, fetchThreats } = useThreats();

  // Local UI state
  const [search,    setSearch]    = useState("");
  const [severity,  setSeverity]  = useState("all");
  const [type,      setType]      = useState("all");
  const [page,      setPage]      = useState(1);
  const [showForm,  setShowForm]  = useState(false);
  const [editItem,  setEditItem]  = useState(null);   // null = Add mode, object = Edit mode
  const [deleting,  setDeleting]  = useState(null);   // id being deleted

  // Debounce search so filter doesn't run on every keystroke
  const debouncedSearch = useDebounce(search, 400);

  // Derived: unique types for the filter dropdown
  const allTypes = useMemo(() => {
    const s = new Set(threats.map((t) => t.type));
    return ["all", ...Array.from(s).sort()];
  }, [threats]);

  // Filter + search logic (re-runs only when dependencies change)
  const filtered = useMemo(() => {
    return threats.filter((t) => {
      const matchSearch =
        !debouncedSearch ||
        t.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        t.description.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchSeverity = severity === "all" || t.severity === severity;
      const matchType     = type === "all"     || t.type     === type;
      return matchSearch && matchSeverity && matchType;
    });
  }, [threats, debouncedSearch, severity, type]);

  // Reset to page 1 when filters change
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1); // always reset to first page
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this threat? This cannot be undone.")) return;
    setDeleting(id);
    await deleteThreat(id);
    setDeleting(null);
  };

  const openEdit = (threat) => {
    setEditItem(threat);
    setShowForm(true);
  };

  const openAdd = () => {
    setEditItem(null);
    setShowForm(true);
  };

  // --- Render ---
  if (loading && threats.length === 0) return <SkeletonTable rows={6} />;
  if (error) return <ErrorState message={error} onRetry={fetchThreats} />;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
          <input
            type="text"
            placeholder="Search threats..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="cyber-input pl-9"
          />
        </div>

        {/* Severity filter */}
        <select
          value={severity}
          onChange={handleFilterChange(setSeverity)}
          className="cyber-input w-auto min-w-[130px]"
        >
          <option value="all" className="bg-gray-900">All Severities</option>
          <option value="high"   className="bg-gray-900">High</option>
          <option value="medium" className="bg-gray-900">Medium</option>
          <option value="low"    className="bg-gray-900">Low</option>
        </select>

        {/* Type filter */}
        <select
          value={type}
          onChange={handleFilterChange(setType)}
          className="cyber-input w-auto min-w-[130px]"
        >
          {allTypes.map((t) => (
            <option key={t} value={t} className="bg-gray-900 capitalize">
              {t === "all" ? "All Types" : t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>

        {/* Refresh */}
        <button onClick={fetchThreats} className="btn-ghost flex items-center gap-2" title="Refresh">
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        {/* Add */}
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Threat
        </button>
      </div>

      {/* Result count */}
      <p className="text-gray-600 text-xs font-mono">
        Showing {paginated.length} of {filtered.length} threats
        {debouncedSearch && ` · query: "${debouncedSearch}"`}
      </p>

      {/* Table */}
      {paginated.length === 0 ? (
        <EmptyState
          title="No threats match your filters"
          message="Try a different search query or clear filters."
        />
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4
                          px-4 py-3 border-b border-gray-800 text-gray-600 text-xs font-mono uppercase tracking-wider">
            <span>Title</span>
            <span>Severity</span>
            <span>Type</span>
            <span>Status</span>
            <span>Date</span>
            <span>Actions</span>
          </div>

          {/* Rows */}
          {paginated.map((threat) => (
            <div
              key={threat.id}
              className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]
                         gap-2 md:gap-4 px-4 py-3 border-b border-gray-800 last:border-0
                         hover:bg-gray-800 hover:bg-opacity-50 transition-colors duration-150"
            >
              {/* Title */}
              <div>
                <p className="text-gray-200 text-sm font-mono font-medium truncate">{threat.title}</p>
                <p className="text-gray-600 text-xs font-mono truncate mt-0.5 md:hidden">
                  {threat.type} · {threat.date}
                </p>
              </div>

              {/* Severity */}
              <div className="flex items-center">
                <SeverityBadge severity={threat.severity} />
              </div>

              {/* Type */}
              <div className="hidden md:flex items-center">
                <TypeBadge type={threat.type} />
              </div>

              {/* Status */}
              <div className="hidden md:flex items-center">
                <StatusBadge status={threat.status} />
              </div>

              {/* Date */}
              <div className="hidden md:flex items-center">
                <span className="text-gray-500 text-xs font-mono">{formatDate(threat.date)}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEdit(threat)}
                  className="text-gray-600 hover:text-cyan-400 transition-colors"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(threat.id)}
                  disabled={deleting === threat.id}
                  className="text-gray-600 hover:text-red-400 transition-colors disabled:opacity-40"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-gray-600 text-xs font-mono">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30"
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 text-xs font-mono rounded transition-colors
                  ${p === page
                    ? "bg-green-400 bg-opacity-20 text-green-400 border border-green-400 border-opacity-40"
                    : "text-gray-500 hover:text-gray-200 border border-gray-800 hover:border-gray-700"}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      {showForm && (
        <ThreatForm
          existing={editItem}
          onClose={() => { setShowForm(false); setEditItem(null); }}
        />
      )}
    </div>
  );
}
