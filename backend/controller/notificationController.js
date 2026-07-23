// Notification feed: list recent events and mark them read.

import Notification from '../models/Notification.js';
import { ok, fail } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';

// GET /api/notifications  — team-wide feed, newest first.
export const listNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .populate('notice', 'title');
  return ok(res, notifications);
});

// PATCH /api/notifications/:id/read
export const markRead = asyncHandler(async (req, res) => {
  const n = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
  if (!n) return fail(res, 404, 'Notification not found');
  return ok(res, n, 'Marked read');
});
