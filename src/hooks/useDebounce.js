/**
 * hooks/useDebounce.js
 * Delays updating a value until the user stops typing.
 * Used in search inputs to avoid filtering on every keystroke.
 *
 * How it works:
 *   - Every time `value` changes, a 500ms timer is set.
 *   - If value changes again before timer fires, it resets.
 *   - Only when user stops typing for 500ms does `debouncedValue` update.
 */
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Start a timer
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancel timer if value changes before delay
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
