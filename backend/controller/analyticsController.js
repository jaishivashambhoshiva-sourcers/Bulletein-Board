// Analytics: engagement overview, category distribution, and per-member
// acknowledgement rates. Computed live from the notices/users collections.

import Notice from '../models/Notice.js';
import User from '../models/User.js';
import { ok } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { CATEGORIES } from '../config/constants.js';

// GET /api/analytics/overview  (requires analytics permission)
export const overview = asyncHandler(async (req, res) => {
  const [notices, users] = await Promise.all([
    Notice.find({ status: 'published' }).lean({ virtuals: true }),
    User.find().lean(),
  ]);

  // Average read rate across published notices.
  const avgReadRate = notices.length
    ? Math.round(
        (notices.reduce((sum, n) => sum + n.acked / (n.total || 1), 0) / notices.length) * 100
      )
    : 0;

  // Comments posted in the last 7 days.
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const weeklyComments = notices.reduce(
    (sum, n) => sum + n.comments.filter((c) => new Date(c.createdAt) >= weekAgo).length,
    0
  );

  // Category distribution.
  const byCategory = CATEGORIES.map((name) => ({
    name,
    count: notices.filter((n) => n.category === name).length,
  })).filter((c) => c.count > 0);

  // Per-member engagement = share of published notices the member acknowledged.
  const totalPublished = notices.length || 1;
  const engagement = users.map((u) => {
    const ackedCount = notices.filter((n) =>
      (n.acknowledgements || []).some((a) => a.toString() === u._id.toString())
    ).length;
    return {
      name: u.name,
      role: u.role,
      rate: Math.round((ackedCount / totalPublished) * 100),
    };
  });

  return ok(res, {
    avgReadRate,
    avgResponseTime: '2.4h', // placeholder until ack timestamps are tracked
    weeklyComments,
    byCategory,
    engagement,
  });
});
