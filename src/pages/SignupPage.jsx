/**
 * pages/SignupPage.jsx
 * Frontend-only registration. Stores new user in memory + localStorage.
 */
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { analyzePassword } from "../utils/passwordStrength";

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate   = useNavigate();

  const [form,    setForm]    = useState({ name: "", email: "", password: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw,  setShowPw]  = useState(false);

  const pwStrength = analyzePassword(form.password);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
      return;
    }
    if (pwStrength.score < 40) {
      setError("Password is too weak. Please choose a stronger password.");
      return;
    }
    setLoading(true);
    const result = await signup(form.name, form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#00d4ff 1px, transparent 1px), linear-gradient(90deg, #00d4ff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative w-full max-w-sm">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 shadow-2xl animate-fade-in">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-full bg-cyan-400 bg-opacity-10 border border-cyan-400
                            border-opacity-30 flex items-center justify-center mb-4">
              <Shield className="w-7 h-7 text-cyan-400" />
            </div>
            <h1 className="font-display text-lg font-bold text-cyan-400 tracking-widest">CREATE ACCOUNT</h1>
            <p className="text-gray-600 text-xs font-mono mt-1">Join CyberWatch platform</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-gray-500 text-xs font-mono mb-1 block">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Carter"
                className="cyber-input"
              />
            </div>

            <div>
              <label className="text-gray-500 text-xs font-mono mb-1 block">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.io"
                className="cyber-input"
              />
            </div>

            <div>
              <label className="text-gray-500 text-xs font-mono mb-1 block">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="cyber-input pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength bar */}
              {form.password && (
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pwStrength.score}%`,
                        backgroundColor: pwStrength.color,
                      }}
                    />
                  </div>
                  <p className="text-xs font-mono" style={{ color: pwStrength.color }}>
                    {pwStrength.label}
                  </p>
                  {pwStrength.suggestions.length > 0 && (
                    <p className="text-gray-600 text-[10px] font-mono">
                      Tip: {pwStrength.suggestions[0]}
                    </p>
                  )}
                </div>
              )}
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 bg-red-500 bg-opacity-10
                              border border-red-500 border-opacity-20 px-3 py-2 rounded">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p className="text-xs font-mono">{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2 disabled:opacity-60">
              {loading ? "Creating account..." : "Create Account →"}
            </button>
          </form>

          <p className="text-center text-gray-600 text-xs font-mono mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-green-400 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
