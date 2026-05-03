/**
 * utils/formatters.js
 * Small helper functions used throughout the app.
 */

/** Format a date string to a readable format */
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

/** Return badge class based on severity */
export function severityClass(severity) {
  const map = { high: "badge-high", medium: "badge-medium", low: "badge-low" };
  return map[severity] || "badge-low";
}

/** Return text color class based on severity */
export function severityColor(severity) {
  const map = { high: "#ff4455", medium: "#ffcc00", low: "#00ff88" };
  return map[severity] || "#6b7280";
}

/** Capitalize first letter */
export function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** Generate a simple unique ID for new threats */
export function generateId() {
  return "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

/** Simulate a network delay (API simulation) */
export function delay(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
