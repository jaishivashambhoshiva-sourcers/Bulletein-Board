// Team roster seed data. Represents the 14-person org (roles + presence status).

export const TEAM = [
  { name: 'Siya', role: 'Manager', status: 'online' },
  { name: 'Dhananjay', role: 'Team member', status: 'online' },
  { name: 'Ritesh', role: 'Admin', status: 'away' },
  { name: 'Shobhit', role: 'Team member', status: 'online' },
  { name: 'Trisha', role: 'Team member', status: 'offline' },
  { name: 'Tushar', role: 'Team member', status: 'online' },
  { name: 'Neel', role: 'Team member', status: 'online' },
  { name: 'Arjun', role: 'Team member', status: 'away' },
  { name: 'Priya', role: 'Team member', status: 'online' },
  { name: 'Kavya', role: 'Team member', status: 'offline' },
];

// Per-member engagement rates (%) used by the analytics screen, index-aligned
// with TEAM above.
export const ENGAGEMENT_RATES = [90, 75, 60, 85, 40, 95, 70, 55, 80, 30];
