/**
 * utils/passwordStrength.js
 * Real password strength analysis logic.
 * Returns a score (0-100), label, color, and list of issues.
 */

export function analyzePassword(password) {
  if (!password) return { score: 0, label: "None", color: "gray", issues: [], suggestions: [] };

  let score = 0;
  const issues = [];
  const suggestions = [];

  // Length checks
  if (password.length >= 8)  score += 10;
  if (password.length >= 12) score += 15;
  if (password.length >= 16) score += 10;
  if (password.length < 8)  issues.push("Too short — use at least 8 characters");

  // Character variety
  const hasLower   = /[a-z]/.test(password);
  const hasUpper   = /[A-Z]/.test(password);
  const hasDigit   = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  if (hasLower)   score += 10; else suggestions.push("Add lowercase letters");
  if (hasUpper)   score += 15; else suggestions.push("Add uppercase letters");
  if (hasDigit)   score += 15; else suggestions.push("Add numbers");
  if (hasSpecial) score += 20; else suggestions.push("Add special characters (!@#$%...)");

  // Bonus: all four types
  if (hasLower && hasUpper && hasDigit && hasSpecial) score += 5;

  // Penalty: common patterns
  const commonPatterns = [
    /^123/, /password/i, /qwerty/i, /abc123/i, /letmein/i, /admin/i, /(.)\1{3,}/
  ];
  commonPatterns.forEach((pattern) => {
    if (pattern.test(password)) {
      score -= 20;
      issues.push("Contains common or predictable pattern");
    }
  });

  score = Math.max(0, Math.min(100, score));

  let label, color;
  if (score < 20)      { label = "Very Weak";  color = "#ff4455"; }
  else if (score < 40) { label = "Weak";        color = "#ff8c00"; }
  else if (score < 60) { label = "Fair";        color = "#ffcc00"; }
  else if (score < 80) { label = "Strong";      color = "#00d4ff"; }
  else                 { label = "Very Strong"; color = "#00ff88"; }

  return { score, label, color, issues, suggestions };
}

/**
 * Simulates checking a password against a known breached passwords list.
 * In a real app, this would use the HaveIBeenPwned API (k-anonymity model).
 */
export function isCommonPassword(password) {
  const commonList = [
    "password", "123456", "password123", "admin", "letmein",
    "qwerty", "abc123", "iloveyou", "monkey", "dragon",
    "master", "sunshine", "princess", "welcome", "shadow",
  ];
  return commonList.includes(password.toLowerCase());
}
