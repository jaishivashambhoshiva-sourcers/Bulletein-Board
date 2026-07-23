// Role definitions and the permission matrix that drives every access decision
// in the app (nav visibility, screen guards, create/approve/moderate actions).

export const ROLES = ['Director', 'HR', 'Admin', 'Manager', 'Team member'];

export const ROLE_PERMS = {
  Director: { create: 1, approve: 1, moderate: 1, analytics: 1, admin: 1 },
  HR: { create: 1, approve: 0, moderate: 0, analytics: 0, admin: 0 },
  Admin: { create: 0, approve: 1, moderate: 1, analytics: 1, admin: 1 },
  Manager: { create: 1, approve: 0, moderate: 0, analytics: 0, admin: 0 },
  'Team member': { create: 0, approve: 0, moderate: 0, analytics: 0, admin: 0 },
};

// Whether a notice needs Director/Admin approval given the author role + priority.
// Director always auto-publishes; HR needs approval only for critical; Manager
// needs approval for high or critical.
export function needsApproval(role, priority) {
  if (role === 'Manager' && (priority === 'critical' || priority === 'high')) return true;
  if (role === 'HR' && priority === 'critical') return true;
  return false;
}
