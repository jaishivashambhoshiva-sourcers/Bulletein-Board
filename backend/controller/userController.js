// User management (admin panel): list users, change a user's role, update
// presence status.

import User from '../models/User.js';
import { ok, fail } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { ROLES } from '../config/constants.js';

// GET /api/users
export const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: 1 });
  return ok(res, users);
});

// PATCH /api/users/:id/role  { role }  (requires admin permission)
export const changeRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!ROLES.includes(role)) return fail(res, 400, 'Invalid role');

  const user = await User.findById(req.params.id);
  if (!user) return fail(res, 404, 'User not found');

  user.role = role;
  await user.save();
  return ok(res, user, 'Role updated');
});

// PATCH /api/users/status  { status }  (updates the caller's own presence)
export const updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['online', 'away', 'offline'].includes(status)) return fail(res, 400, 'Invalid status');

  req.user.status = status;
  await req.user.save();
  return ok(res, { status }, 'Status updated');
});
