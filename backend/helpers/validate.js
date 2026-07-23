// Tiny validation helpers — pure functions, no dependencies.

export function isEmail(v) {
  return typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// Returns an array of missing field names from `body` for the given keys.
export function missingFields(body, keys) {
  return keys.filter((k) => body[k] === undefined || body[k] === null || body[k] === '');
}

// Today's date as an ISO YYYY-MM-DD string (used as a notice's publish date).
export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}
