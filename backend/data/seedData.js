// Static seed content used by data/seed.js to populate a fresh database.
// Mirrors the frontend's demo dataset so the two line up during development.

export const USERS = [
  { name: 'Raj', email: 'raj@avadeti.com', role: 'Director', status: 'online' },
  { name: 'Neha', email: 'neha@avadeti.com', role: 'HR', status: 'online' },
  { name: 'Ritesh', email: 'ritesh@avadeti.com', role: 'Admin', status: 'away' },
  { name: 'Siya', email: 'siya@avadeti.com', role: 'Manager', status: 'online' },
  { name: 'Dhananjay', email: 'dhananjay@avadeti.com', role: 'Team member', status: 'online' },
  { name: 'Shobhit', email: 'shobhit@avadeti.com', role: 'Team member', status: 'online' },
  { name: 'Trisha', email: 'trisha@avadeti.com', role: 'Team member', status: 'offline' },
  { name: 'Tushar', email: 'tushar@avadeti.com', role: 'Team member', status: 'online' },
  { name: 'Neel', email: 'neel@avadeti.com', role: 'Team member', status: 'online' },
  { name: 'Arjun', email: 'arjun@avadeti.com', role: 'Team member', status: 'away' },
  { name: 'Priya', email: 'priya@avadeti.com', role: 'Team member', status: 'online' },
  { name: 'Kavya', email: 'kavya@avadeti.com', role: 'Team member', status: 'offline' },
];

export const CATEGORIES = [
  { name: 'HR', color: '#4ECDC4', description: 'Performance, leave, onboarding' },
  { name: 'Policy', color: '#FFA502', description: 'Policies, compliance, regulation' },
  { name: 'General', color: '#C9A96E', description: 'Office and general announcements' },
  { name: 'Event', color: '#7B68EE', description: 'Outings, town halls, celebrations' },
  { name: 'IT', color: '#FF6B6B', description: 'VPN, servers, systems' },
  { name: 'Urgent', color: '#FF4757', description: 'Emergency notices' },
];

// Notices reference authors by email (resolved to ObjectIds during seeding).
export const NOTICES = [
  { title: 'Q3 performance review schedule', category: 'HR', priority: 'high', authorEmail: 'neha@avadeti.com', date: '2026-07-20', pinned: true, ackedCount: 7, total: 10,
    body: 'All team members are required to complete self-assessments by August 5th. Manager reviews will follow from August 8-15. Please use the updated review template available on the shared drive.',
    comments: [ { user: 'Siya', text: "Template link isn't working — can you re-share?" }, { user: 'Trisha', text: 'Done with my self-assessment!' } ] },
  { title: 'Office renovation — Phase 2 begins Monday', category: 'General', priority: 'critical', authorEmail: 'raj@avadeti.com', date: '2026-07-19', pinned: true, ackedCount: 10, total: 10,
    body: 'The second floor conference rooms will be under renovation from July 22-August 10. Please use the ground floor meeting room or book virtual rooms.',
    comments: [ { user: 'Ritesh', text: 'Will the server room access be affected?' } ] },
  { title: 'New leave policy effective August 1', category: 'Policy', priority: 'high', authorEmail: 'neha@avadeti.com', date: '2026-07-18', pinned: false, ackedCount: 4, total: 10,
    body: 'Starting August 1st, the updated leave policy introduces flexible personal days. Key changes include carry-forward of up to 5 unused leaves and a new wellness day category.',
    comments: [] },
  { title: 'Team outing — vote for destination', category: 'Event', priority: 'normal', authorEmail: 'siya@avadeti.com', date: '2026-07-17', pinned: false, ackedCount: 8, total: 10,
    body: "It's time for our quarterly team outing! Please vote by Friday. Options: Manesar resort, Neemrana Fort, or Damdama Lake adventure park.",
    comments: [ { user: 'Dhananjay', text: 'Neemrana gets my vote!' }, { user: 'Shobhit', text: '+1 Neemrana' }, { user: 'Tushar', text: 'Damdama for the adventure activities!' } ] },
  { title: 'VPN access update — action required', category: 'IT', priority: 'critical', authorEmail: 'ritesh@avadeti.com', date: '2026-07-16', pinned: false, ackedCount: 6, total: 10,
    body: 'All remote workers must update their VPN client to version 4.2 before July 25. The old version will be decommissioned.',
    comments: [] },
  { title: 'Monthly town hall — July 25 at 3 PM', category: 'Event', priority: 'normal', authorEmail: 'raj@avadeti.com', date: '2026-07-15', pinned: false, ackedCount: 9, total: 10,
    body: 'Join us for the monthly town hall this Friday. Agenda includes Q2 results review and new project announcements.',
    comments: [] },
  { title: 'Fire drill scheduled for 11 AM', category: 'General', priority: 'high', authorEmail: 'ritesh@avadeti.com', date: '2026-07-22', pinned: false, ackedCount: 2, total: 10,
    body: 'Mandatory fire drill on July 22nd at 11 AM. All team members must evacuate to the assembly point. Duration: approximately 20 minutes.',
    comments: [] },
  { title: 'New joiner welcome — Ananya', category: 'HR', priority: 'normal', authorEmail: 'neha@avadeti.com', date: '2026-07-22', pinned: false, ackedCount: 5, total: 10,
    body: "Please welcome Ananya who joins us as a content strategist starting today. She'll be sitting on the second floor near the design team.",
    comments: [ { user: 'Trisha', text: 'Welcome Ananya! 🎉' } ] },
  { title: 'Server maintenance window tonight', category: 'IT', priority: 'critical', authorEmail: 'ritesh@avadeti.com', date: '2026-07-21', pinned: true, ackedCount: 8, total: 10,
    body: 'Scheduled server maintenance from 11 PM to 3 AM tonight. All internal tools will be unavailable during this window. Please save your work beforehand.',
    comments: [] },
  { title: 'Client feedback session prep', category: 'General', priority: 'normal', authorEmail: 'siya@avadeti.com', date: '2026-07-21', pinned: false, ackedCount: 3, total: 10,
    body: 'Reminder to prepare your project updates for the client feedback session on July 23rd. Templates have been shared via email.',
    comments: [] },
];
