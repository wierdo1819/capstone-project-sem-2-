/**
 * context/ThreatContext.jsx
 *
 * Manages all threat data + CRUD operations globally.
 * Simulates API calls with setTimeout (delay).
 *
 * VIVA EXPLANATION:
 *   - State: `threats` array stored in React state
 *   - CRUD: functions that mutate the array and update state
 *   - API Simulation: each function wraps the operation in a setTimeout
 *     to mimic real network latency
 */
import { createContext, useContext, useState, useCallback } from "react";
import initialThreats from "../data/threats.json";
import { generateId, delay } from "../utils/formatters";

const ThreatContext = createContext(null);

export function ThreatProvider({ children }) {
  // Core state
  const [threats, setThreats]   = useState(initialThreats);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  /**
   * READ — Fetch all threats (simulates GET /api/threats)
   * useCallback prevents unnecessary re-creation of the function.
   */
  const fetchThreats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await delay(600); // simulate network
      setThreats([...initialThreats]); // "re-fetch" from mock source
    } catch (err) {
      setError("Failed to fetch threats. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * CREATE — Add new threat (simulates POST /api/threats)
   */
  const addThreat = async (threatData) => {
    setLoading(true);
    try {
      await delay(500);
      const newThreat = {
        ...threatData,
        id: generateId(),
        date: new Date().toISOString().split("T")[0],
      };
      setThreats((prev) => [newThreat, ...prev]);
      return { success: true };
    } catch {
      return { success: false, error: "Failed to add threat" };
    } finally {
      setLoading(false);
    }
  };

  /**
   * UPDATE — Edit existing threat (simulates PUT /api/threats/:id)
   */
  const updateThreat = async (id, updatedData) => {
    setLoading(true);
    try {
      await delay(500);
      setThreats((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
      );
      return { success: true };
    } catch {
      return { success: false, error: "Failed to update threat" };
    } finally {
      setLoading(false);
    }
  };

  /**
   * DELETE — Remove threat (simulates DELETE /api/threats/:id)
   */
  const deleteThreat = async (id) => {
    setLoading(true);
    try {
      await delay(400);
      setThreats((prev) => prev.filter((t) => t.id !== id));
      return { success: true };
    } catch {
      return { success: false, error: "Failed to delete threat" };
    } finally {
      setLoading(false);
    }
  };

  // Stats derived from current threats (computed, not stored)
  const stats = {
    total:  threats.length,
    high:   threats.filter((t) => t.severity === "high").length,
    active: threats.filter((t) => t.status === "active").length,
    resolved: threats.filter((t) => t.status === "resolved" || t.status === "mitigated").length,
  };

  const value = { threats, loading, error, stats, fetchThreats, addThreat, updateThreat, deleteThreat };

  return <ThreatContext.Provider value={value}>{children}</ThreatContext.Provider>;
}

export function useThreats() {
  const ctx = useContext(ThreatContext);
  if (!ctx) throw new Error("useThreats must be used inside ThreatProvider");
  return ctx;
}
