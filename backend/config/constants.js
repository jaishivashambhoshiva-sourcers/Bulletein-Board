// Domain constants shared across the backend: roles, the permission matrix, and
// the approval-routing rule. Single source of truth so models, middleware and
// controllers all agree.

export const ROLES = ['Director', 'HR', 'Admin', 'Manager', 'Team member'];

export const CATEGORIES = ['HR', 'Policy', 'General', 'Event', 'IT', 'Urgent'];

export const PRIORITIES = ['critical', 'high', 'normal', 'low'];

export const NOTICE_STATUSES = ['draft', 'pending', 'rejected', 'published', 'expired'];

// Capability flags per role. Mirrors the frontend permission matrix.
export const ROLE_PERMS = {
  Director:      { create: true,  approve: true,  moderate: true,  analytics: true,  admin: true,  pin: true,  delete: true },
  HR:            { create: true,  approve: false, moderate: false, analytics: false, admin: false, pin: true,  delete: false },
  Admin:         { create: false, approve: true,  moderate: true,  analytics: true,  admin: true,  pin: false, delete: true },
  Manager:       { create: true,  approve: false, moderate: false, analytics: false, admin: false, pin: false, delete: false },
  'Team member': { create: false, approve: false, moderate: false, analytics: false, admin: false, pin: false, delete: false },
};

export function can(role, permission) {
  return !!ROLE_PERMS[role]?.[permission];
}

// Approval routing: given the author's role + notice priority, decide whether the
// notice publishes immediately or must wait for Director/Admin review.
//   Director  -> always auto-publish
//   HR        -> approval only for critical
//   Manager   -> approval for high or critical
export function needsApproval(role, priority) {
  if (role === 'Manager' && (priority === 'critical' || priority === 'high')) return true;
  if (role === 'HR' && priority === 'critical') return true;
  return false;
}
