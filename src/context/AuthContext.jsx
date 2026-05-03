/**
 * context/AuthContext.jsx
 *
 * Manages authentication state globally.
 * Uses localStorage so the user stays logged in on refresh.
 *
 * VIVA EXPLANATION:
 *   Context API provides a "global store" — any component can read/write
 *   auth state without passing props through every level (prop drilling).
 */
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

// 1. Create the context
const AuthContext = createContext(null);

// Fake registered users (simulates a user database)
const MOCK_USERS = [
  { id: 1, name: "Alex Carter",  email: "admin@cyberwatch.io", password: "Admin@123", role: "admin" },
  { id: 2, name: "Sam Rivera",   email: "analyst@cyberwatch.io", password: "Analyst@1", role: "analyst" },
];

// 2. Provider component — wraps the whole app
export function AuthProvider({ children }) {
  const [user, setUser, removeUser] = useLocalStorage("cyberUser", null);

  /**
   * login() — simulates API call with setTimeout
   * Returns { success, error }
   */
  const login = async (email, password) => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      const { password: _pw, ...safeUser } = found; // never store password
      setUser(safeUser);
      return { success: true };
    }
    return { success: false, error: "Invalid email or password" };
  };

  /**
   * signup() — registers new user (stores in memory only)
   */
  const signup = async (name, email, password) => {
    await new Promise((r) => setTimeout(r, 800));

    const exists = MOCK_USERS.find((u) => u.email === email);
    if (exists) return { success: false, error: "Email already registered" };

    const newUser = { id: Date.now(), name, email, role: "analyst" };
    MOCK_USERS.push({ ...newUser, password });
    setUser(newUser);
    return { success: true };
  };

  const logout = () => removeUser();

  // 3. Expose values via context
  const value = { user, login, signup, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Custom hook for easy consumption
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
