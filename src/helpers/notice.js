// Pure helpers for notice styling, ranking, filtering and grouping.

import { PRIORITY_COLORS, STATUS_COLORS } from '../constants/colors.js';

export function priorityColor(p) {
  return PRIORITY_COLORS[p] || '#888888';
}

export function statusColor(s) {
  return STATUS_COLORS[s] || '#555555';
}

// Lower rank = higher priority, used for sorting and picking the calendar dot.
export function pRank(p) {
  return { critical: 0, high: 1, normal: 2, low: 3 }[p] ?? 9;
}

// Map of ISO date -> notices on that date (for calendar indicators).
export function getNoticeDates(notices) {
  const m = {};
  notices.forEach((n) => {
    if (!m[n.date]) m[n.date] = [];
    m[n.date].push(n);
  });
  return m;
}

// Apply category + date + search filters, then the active sort. Returns a new
// array — never mutates the input.
export function getFilteredNotices(notices, { selectedDate, filterCat, search, sortBy }) {
  let list = [...notices];
  if (selectedDate) list = list.filter((n) => n.date === selectedDate);
  if (filterCat && filterCat !== 'All') list = list.filter((n) => n.category === filterCat);
  if (search && search.trim()) {
    const q = search.toLowerCase();
    list = list.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.author.toLowerCase().includes(q)
    );
  }
  if (sortBy === 'newest') list.sort((a, b) => b.date.localeCompare(a.date));
  else if (sortBy === 'oldest') list.sort((a, b) => a.date.localeCompare(b.date));
  else if (sortBy === 'priority') list.sort((a, b) => pRank(a.priority) - pRank(b.priority));
  else if (sortBy === 'comments') list.sort((a, b) => b.comments.length - a.comments.length);
  return list;
}

// Group notices under their date, sorted newest date first. Returns
// [ [dateStr, notices[]], ... ].
export function groupByDate(notices) {
  const g = {};
  notices.forEach((n) => {
    if (!g[n.date]) g[n.date] = [];
    g[n.date].push(n);
  });
  return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0]));
}
