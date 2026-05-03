import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider }   from "./context/AuthContext";
import { ThreatProvider } from "./context/ThreatContext";
import { Layout }         from "./components/layout/Layout";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";

// Lazy-loaded pages for performance
const LoginPage          = lazy(() => import("./pages/LoginPage"));
const SignupPage         = lazy(() => import("./pages/SignupPage"));
const DashboardPage      = lazy(() => import("./pages/DashboardPage"));
const ThreatExplorerPage = lazy(() => import("./pages/ThreatExplorerPage"));
const ToolsPage          = lazy(() => import("./pages/ToolsPage"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-600 text-xs font-mono animate-pulse">Loading module...</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThreatProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/login"  element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/threats"   element={<ThreatExplorerPage />} />
                  <Route path="/tools"     element={<ToolsPage />} />
                </Route>
              </Route>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ThreatProvider>
    </AuthProvider>
  );
}
