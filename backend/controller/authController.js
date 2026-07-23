// Auth business logic: register, login, current-user, preferences, logout.

import User from '../models/User.js';
import { signToken } from '../helpers/jwt.js';
import { ok, created, fail } from '../helpers/apiResponse.js';
import { isEmail, missingFields } from '../helpers/validate.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { ROLES } from '../config/constants.js';

// POST /api/auth/register
export const register = asyncHandler(async (req, res) => {
  const missing = missingFields(req.body, ['name', 'email', 'password']);
  if (missing.length) return fail(res, 400, `Missing fields: ${missing.join(', ')}`);

  const { name, email, password, role } = req.body;
  if (!isEmail(email)) return fail(res, 400, 'Invalid email address');
  if (role && !ROLES.includes(role)) return fail(res, 400, 'Invalid role');

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return fail(res, 409, 'An account with this email already exists');

  const user = await User.create({ name, email, password, role: role || 'Team member' });
  const token = signToken({ id: user.id, role: user.role });
  return created(res, { token, user }, 'Account created');
});

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const missing = missingFields(req.body, ['email', 'password']);
  if (missing.length) return fail(res, 400, `Missing fields: ${missing.join(', ')}`);

  const { email, password } = req.body;
  // password is select:false on the schema, so ask for it explicitly.
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) return fail(res, 401, 'Invalid email or password');

  const match = await user.comparePassword(password);
  if (!match) return fail(res, 401, 'Invalid email or password');

  user.status = 'online';
  await user.save();

  const token = signToken({ id: user.id, role: user.role });
  return ok(res, { token, user }, 'Logged in');
});

// GET /api/auth/me
export const me = asyncHandler(async (req, res) => ok(res, req.user));

// PATCH /api/auth/preferences
export const updatePreferences = asyncHandler(async (req, res) => {
  const { notifications, display } = req.body;
  if (notifications) req.user.preferences.notifications = { ...req.user.preferences.notifications, ...notifications };
  if (display) req.user.preferences.display = { ...req.user.preferences.display, ...display };
  await req.user.save();
  return ok(res, req.user.preferences, 'Preferences updated');
});

// POST /api/auth/logout
export const logout = asyncHandler(async (req, res) => {
  req.user.status = 'offline';
  await req.user.save();
  return ok(res, null, 'Logged out');
});
