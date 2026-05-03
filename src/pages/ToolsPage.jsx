/**
 * pages/ToolsPage.jsx
 * Security Tools:
 *   1. Email Breach Checker — simulates API call with setTimeout
 *   2. Password Strength Analyzer — real logic from utils
 */
import { useState } from "react";
import { Search, Lock, CheckCircle, XCircle, Loader2, Wrench, AlertTriangle } from "lucide-react";
import { analyzePassword, isCommonPassword } from "../utils/passwordStrength";
import { delay } from "../utils/formatters";

// ── Mock breached emails database ──
const BREACHED_EMAILS = [
  "test@gmail.com", "john@yahoo.com", "admin@hotmail.com",
  "user@outlook.com", "demo@test.com", "admin@example.com",
  "info@company.com",
];

// ════════════════════════════════
// Tool 1: Email Breach Checker
// ════════════════════════════════
function EmailBreachChecker() {
  const [email,   setEmail]   = useState("");
  const [result,  setResult]  = useState(null);  // null | { breached, email }
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const checkBreach = async () => {
    if (!email.includes("@")) { setError("Enter a valid email address"); return; }
    setError("");
    setResult(null);
    setLoading(true);

    try {
      // ─── API Simulation ───
      // In production: fetch("https://haveibeenpwned.com/api/v3/breachedaccount/" + email)
      // Here: we simulate network latency with setTimeout (delay utility)
      await delay(1200);

      const breached = BREACHED_EMAILS.includes(email.toLowerCase());
      setResult({ breached, email });
    } catch {
      setError("Failed to check breach status. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 rounded-lg bg-cyan-500 bg-opacity-10">
          <Search className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-cyan-400 tracking-wider">
            EMAIL BREACH CHECKER
          </h2>
          <p className="text-gray-600 text-xs font-mono">
            Check if an email appears in known data breaches
          </p>
        </div>
      </div>

      {/* Input row */}
      <div className="flex gap-3 mb-4">
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setResult(null); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && checkBreach()}
          placeholder="enter email to check..."
          className="cyber-input flex-1"
        />
        <button
          onClick={checkBreach}
          disabled={loading || !email}
          className="btn-primary flex items-center gap-2 px-5 disabled:opacity-50 whitespace-nowrap"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Checking</>
          ) : (
            <><Search className="w-4 h-4" /> Check</>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-400 text-xs font-mono bg-red-500 bg-opacity-10
                      border border-red-500 border-opacity-20 px-3 py-2 rounded mb-3">
          ⚠ {error}
        </p>
      )}

      {/* Loading indicator */}
      {loading && (
        <div className="flex items-center gap-3 py-4">
          <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
          <span className="text-gray-500 text-xs font-mono animate-pulse">
            Querying breach database...
          </span>
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div
          className={`rounded-lg p-4 border flex items-start gap-3 mt-2
            ${result.breached
              ? "bg-red-500 bg-opacity-10 border-red-500 border-opacity-30"
              : "bg-green-500 bg-opacity-10 border-green-500 border-opacity-30"
            }`}
        >
          {result.breached ? (
            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          ) : (
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          )}
          <div>
            <p className={`font-mono font-semibold text-sm ${result.breached ? "text-red-400" : "text-green-400"}`}>
              {result.breached ? "⚠ Email found in breach database!" : "✓ Email not found in any known breach"}
            </p>
            <p className="text-gray-500 text-xs font-mono mt-1">
              {result.breached
                ? `${result.email} was found in our simulated breach database. Change your password immediately and enable MFA.`
                : `${result.email} appears safe. Continue practicing good password hygiene.`}
            </p>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <p className="text-gray-700 text-[10px] font-mono mt-4">
        ⚠ Simulation only — uses a local mock database. Production would use HaveIBeenPwned API.
      </p>
    </div>
  );
}

// ════════════════════════════════
// Tool 2: Password Strength Meter
// ════════════════════════════════
function PasswordStrengthTool() {
  const [password, setPassword] = useState("");
  const [show,     setShow]     = useState(false);

  // Real logic — runs on every keystroke (no need to debounce, it's pure CPU computation)
  const result  = analyzePassword(password);
  const common  = password.length > 0 && isCommonPassword(password);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 rounded-lg bg-green-500 bg-opacity-10">
          <Lock className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-green-400 tracking-wider">
            PASSWORD STRENGTH ANALYZER
          </h2>
          <p className="text-gray-600 text-xs font-mono">
            Real-time password strength analysis with detailed feedback
          </p>
        </div>
      </div>

      {/* Input */}
      <div className="relative mb-4">
        <input
          type={show ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="type a password to analyze..."
          className="cyber-input pr-12"
        />
        <button
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400
                     text-xs font-mono"
        >
          {show ? "HIDE" : "SHOW"}
        </button>
      </div>

      {password.length > 0 && (
        <div className="space-y-4">
          {/* Common password warning */}
          {common && (
            <div className="flex items-center gap-2 bg-red-500 bg-opacity-15 border border-red-500
                            border-opacity-30 rounded px-3 py-2">
              <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <p className="text-red-400 text-xs font-mono">
                This is one of the most commonly used passwords — never use it!
              </p>
            </div>
          )}

          {/* Strength bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-500 text-xs font-mono">Strength</span>
              <span className="text-xs font-mono font-bold" style={{ color: result.color }}>
                {result.label} ({result.score}/100)
              </span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${result.score}%`, backgroundColor: result.color }}
              />
            </div>
          </div>

          {/* Checklist */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "8+ characters",       pass: password.length >= 8 },
              { label: "12+ characters",       pass: password.length >= 12 },
              { label: "Lowercase letters",    pass: /[a-z]/.test(password) },
              { label: "Uppercase letters",    pass: /[A-Z]/.test(password) },
              { label: "Numbers",              pass: /[0-9]/.test(password) },
              { label: "Special characters",   pass: /[^a-zA-Z0-9]/.test(password) },
            ].map((check) => (
              <div key={check.label} className="flex items-center gap-2">
                {check.pass ? (
                  <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-gray-700 flex-shrink-0" />
                )}
                <span className={`text-xs font-mono ${check.pass ? "text-gray-400" : "text-gray-700"}`}>
                  {check.label}
                </span>
              </div>
            ))}
          </div>

          {/* Issues */}
          {result.issues.length > 0 && (
            <div className="bg-yellow-500 bg-opacity-5 border border-yellow-500 border-opacity-20 rounded p-3">
              <p className="text-yellow-400 text-xs font-mono font-semibold mb-1">⚠ Issues detected:</p>
              {result.issues.map((issue, i) => (
                <p key={i} className="text-gray-500 text-xs font-mono">• {issue}</p>
              ))}
            </div>
          )}

          {/* Suggestions */}
          {result.suggestions.length > 0 && (
            <div>
              <p className="text-gray-600 text-xs font-mono font-semibold mb-1">💡 Suggestions:</p>
              {result.suggestions.map((s, i) => (
                <p key={i} className="text-gray-700 text-xs font-mono">→ {s}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {!password && (
        <p className="text-gray-700 text-xs font-mono text-center py-6">
          Start typing a password to see analysis...
        </p>
      )}
    </div>
  );
}

// ════════════════════════════════
// Page export
// ════════════════════════════════
export default function ToolsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-3">
          <Wrench className="w-5 h-5 text-yellow-400" />
          <h1 className="font-display text-xl font-bold text-gray-100 tracking-wider">
            // SECURITY TOOLS
          </h1>
        </div>
        <p className="text-gray-600 text-xs font-mono mt-1 ml-8">
          Practical security utilities for analysts and end users
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <EmailBreachChecker />
        <PasswordStrengthTool />
      </div>
    </div>
  );
}
