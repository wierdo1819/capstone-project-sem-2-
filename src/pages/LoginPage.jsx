/**
 * pages/LoginPage.jsx
 * Frontend-only authentication.
 * Demo credentials shown on screen for easy testing.
 */
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [form,    setForm]    = useState({ email: "", password: "" });
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw,  setShowPw]  = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    const result = await login(form.email, form.password);
    setLoading(false);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.error);
    }
  };

  // Quick fill for demo
  const fillDemo = () =>
    setForm({ email: "admin@cyberwatch.io", password: "Admin@123" });

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#00ff88 1px, transparent 1px), linear-gradient(90deg, #00ff88 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 shadow-2xl animate-fade-in">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-full bg-green-400 bg-opacity-10 border border-green-400
                            border-opacity-30 flex items-center justify-center mb-4">
              <Shield className="w-7 h-7 text-green-400" />
            </div>
            <h1 className="font-display text-lg font-bold text-green-400 tracking-widest">CYBERWATCH</h1>
            <p className="text-gray-600 text-xs font-mono mt-1">Security Operations Dashboard</p>
          </div>

          {/* Demo credentials hint */}
          <div className="bg-cyan-500 bg-opacity-10 border border-cyan-500 border-opacity-20
                          rounded px-3 py-2 mb-6">
            <p className="text-cyan-400 text-xs font-mono">
              🔐 Demo: <span className="text-cyan-300 cursor-pointer underline" onClick={fillDemo}>click to auto-fill</span>
            </p>
            <p className="text-gray-500 text-[10px] font-mono mt-0.5">
              admin@cyberwatch.io / Admin@123
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-gray-500 text-xs font-mono mb-1 block">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="cyber-input"
                autoComplete="email"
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
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-400 bg-red-500 bg-opacity-10
                              border border-red-500 border-opacity-20 px-3 py-2 rounded">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p className="text-xs font-mono">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2 disabled:opacity-60"
            >
              {loading ? "Authenticating..." : "Sign In →"}
            </button>
          </form>

          <p className="text-center text-gray-600 text-xs font-mono mt-6">
            No account?{" "}
            <Link to="/signup" className="text-green-400 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
