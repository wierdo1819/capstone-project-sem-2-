/**
 * hooks/useLocalStorage.js
 * A useState wrapper that persists data to localStorage automatically.
 * Used for auth state so the user stays logged in after page refresh.
 */
import { useState } from "react";

export function useLocalStorage(key, initialValue) {
  // Read from localStorage on first render
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Write to localStorage whenever value changes
  const setValue = (value) => {
    try {
      setStoredValue(value);
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("LocalStorage write error:", err);
    }
  };

  const removeValue = () => {
    try {
      setStoredValue(null);
      localStorage.removeItem(key);
    } catch (err) {
      console.error("LocalStorage remove error:", err);
    }
  };

  return [storedValue, setValue, removeValue];
}
