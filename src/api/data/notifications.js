// Seed notification feed. Each entry carries the notice id it links to so a
// click can navigate straight to the relevant notice detail.

export const NOTIFICATIONS = [
  { icon: 'bell-ringing', color: '#FF4757', text: 'Fire drill notice posted — action required', time: '10m ago', nid: 7 },
  { icon: 'check', color: '#4ECDC4', text: 'Siya acknowledged the Q3 review notice', time: '32m ago', nid: 1 },
  { icon: 'message', color: '#7B68EE', text: 'Dhananjay commented on Team outing vote', time: '1h ago', nid: 4 },
  { icon: 'pin', color: '#C9A96E', text: 'Server maintenance notice pinned by Vikram', time: '3h ago', nid: 9 },
  { icon: 'check', color: '#4ECDC4', text: 'All members acknowledged the renovation notice', time: '5h ago', nid: 2 },
  { icon: 'pencil', color: '#FFA502', text: 'New leave policy posted by HR', time: '1d ago', nid: 3 },
];
