/**
 * components/layout/ProtectedRoute.jsx
 *
 * Guards routes that require authentication.
 * If user is NOT logged in → redirect to /login.
 * If user IS logged in → render the page normally.
 *
 * VIVA EXPLANATION:
 *   React Router's <Navigate> performs a client-side redirect.
 *   We check the auth context (which reads from localStorage).
 *   This means protected pages are inaccessible without logging in.
 */
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  // Not logged in → send to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Logged in → render the child route (via Outlet)
  return <Outlet />;
}
