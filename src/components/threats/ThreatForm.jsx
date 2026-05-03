/**
 * components/threats/ThreatForm.jsx
 * Modal form for adding and editing threats (CRUD — Create / Update).
 */
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useThreats } from "../../context/ThreatContext";

const defaultForm = {
  title: "",
  severity: "medium",
  type: "phishing",
  status: "active",
  description: "",
};

const severities = ["low", "medium", "high"];
const types      = ["phishing", "malware", "brute-force", "intrusion", "vulnerability",
                    "insider", "misconfiguration", "ddos", "physical"];
const statuses   = ["active", "investigating", "contained", "mitigated", "resolved"];

export function ThreatForm({ onClose, existing = null }) {
  const { addThreat, updateThreat, loading } = useThreats();
  const [form, setForm]  = useState(existing || defaultForm);
  const [error, setError] = useState("");

  // If editing, pre-fill the form
  useEffect(() => {
    if (existing) setForm(existing);
  }, [existing]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!form.title.trim()) { setError("Title is required"); return; }
    if (!form.description.trim()) { setError("Description is required"); return; }

    let result;
    if (existing) {
      result = await updateThreat(existing.id, form); // UPDATE
    } else {
      result = await addThreat(form);                 // CREATE
    }

    if (result.success) {
      onClose();
    } else {
      setError(result.error || "Operation failed");
    }
  };

  return (
    /* Backdrop */
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg w-full max-w-lg
                      animate-fade-in shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-800">
          <h2 className="font-display text-sm font-bold text-green-400 tracking-wider">
            {existing ? "// EDIT THREAT" : "// ADD NEW THREAT"}
          </h2>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Title */}
          <div>
            <label className="text-gray-500 text-xs font-mono mb-1 block">Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Phishing Campaign – Finance"
              className="cyber-input"
            />
          </div>

          {/* Row: severity + type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-500 text-xs font-mono mb-1 block">Severity</label>
              <select name="severity" value={form.severity} onChange={handleChange} className="cyber-input">
                {severities.map((s) => (
                  <option key={s} value={s} className="bg-gray-900">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-mono mb-1 block">Type</label>
              <select name="type" value={form.type} onChange={handleChange} className="cyber-input">
                {types.map((t) => (
                  <option key={t} value={t} className="bg-gray-900">{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="text-gray-500 text-xs font-mono mb-1 block">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="cyber-input">
              {statuses.map((s) => (
                <option key={s} value={s} className="bg-gray-900">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="text-gray-500 text-xs font-mono mb-1 block">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe the threat in detail..."
              className="cyber-input resize-none"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-xs font-mono bg-red-500 bg-opacity-10
                          border border-red-500 border-opacity-20 px-3 py-2 rounded">
              ⚠ {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? "Saving..." : existing ? "Update Threat" : "Add Threat"}
            </button>
            <button type="button" onClick={onClose} className="btn-ghost">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
