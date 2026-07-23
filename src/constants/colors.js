// App-wide colour tokens. These mirror the CSS custom properties in index.css
// so JS-driven styles (avatars, badges, charts) stay in sync with the theme.

export const COLORS = {
  bg: '#0A0A16',
  bg2: '#10101F',
  bg3: '#161628',
  gold: '#C9A96E',
  goldDim: '#A8884F',
  teal: '#4ECDC4',
  purple: '#7B68EE',
  red: '#FF4757',
  amber: '#FFA502',
  green: '#97C459',
  pink: '#FF6B9D',
  text: '#E8E4DC',
  text2: '#A5A19A',
  text3: '#6B6B80',
};

// Each role gets a signature colour used for avatars, badges and pills.
export const ROLE_COLORS = {
  Director: '#C9A96E',
  HR: '#4ECDC4',
  Admin: '#7B68EE',
  Manager: '#FF6B6B',
  'Team member': '#97C459',
};

// Priority → colour mapping used across cards, calendar dots and badges.
export const PRIORITY_COLORS = {
  critical: '#FF4757',
  high: '#FFA502',
  normal: '#4ECDC4',
  low: '#888888',
};

// Presence status → dot colour.
export const STATUS_COLORS = {
  online: '#4ECDC4',
  away: '#FFA502',
  offline: '#555555',
};
