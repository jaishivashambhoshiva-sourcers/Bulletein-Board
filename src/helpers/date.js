// Pure date helpers. No side effects, no network — formatting + calendar math.

// "2026-07-22" -> "Jul 22, 2026"
export function fmtDate(d) {
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Zero-padded ISO date string for a given year/month(0-based)/day.
export function isoDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

// Today's date as an ISO string, computed from the local clock.
export function todayIso() {
  const t = new Date();
  return isoDate(t.getFullYear(), t.getMonth(), t.getDate());
}
