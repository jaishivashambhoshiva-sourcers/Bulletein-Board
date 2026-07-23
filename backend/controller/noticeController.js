// Notice business logic: CRUD, filtering/sorting, acknowledgement, comments, and
// the approval workflow (create routing + approve/reject).

import Notice from '../models/Notice.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import { ok, created, fail } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { missingFields, todayIso } from '../helpers/validate.js';
import { can, needsApproval, CATEGORIES, PRIORITIES } from '../config/constants.js';
import { sendApprovalDecisionEmail } from '../services/emailService.js';
import { sendPush } from '../services/pushService.js';
import {
  emitNoticeCreated,
  emitNoticeUpdated,
  emitNoticeDeleted,
  emitComment,
  emitNotification,
} from '../websocket_router/io.js';

const PRIORITY_RANK = { critical: 0, high: 1, normal: 2, low: 3 };

// Persist a notification and broadcast it over WebSocket.
async function pushNotification({ type, text, icon, color, notice }) {
  const n = await Notification.create({ type, text, icon, color, notice: notice?._id });
  emitNotification(n);
  return n;
}

// GET /api/notices  — supports ?category=&date=&search=&sort=&status=
export const listNotices = asyncHandler(async (req, res) => {
  const { category, date, search, sort = 'newest', status = 'published' } = req.query;

  const query = {};
  if (status !== 'all') query.status = status;
  if (category && category !== 'All') query.category = category;
  if (date) query.date = date;
  if (search) {
    const rx = new RegExp(search.trim(), 'i');
    query.$or = [{ title: rx }, { body: rx }, { authorName: rx }];
  }

  let notices = await Notice.find(query).lean({ virtuals: true });

  // Sorting (priority uses a custom rank; the rest are field compares).
  notices.sort((a, b) => {
    if (sort === 'oldest') return a.date.localeCompare(b.date);
    if (sort === 'priority') return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (sort === 'comments') return b.comments.length - a.comments.length;
    return b.date.localeCompare(a.date); // newest (default)
  });

  return ok(res, notices);
});

// GET /api/notices/:id
export const getNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id).lean({ virtuals: true });
  if (!notice) return fail(res, 404, 'Notice not found');
  return ok(res, notice);
});

// POST /api/notices  (requires create permission; approval routed by role+priority)
export const createNotice = asyncHandler(async (req, res) => {
  const missing = missingFields(req.body, ['title', 'body']);
  if (missing.length) return fail(res, 400, `Missing fields: ${missing.join(', ')}`);

  const { title, body, category = 'General', priority = 'normal', pinned = false, total = 10 } = req.body;
  if (!CATEGORIES.includes(category)) return fail(res, 400, 'Invalid category');
  if (!PRIORITIES.includes(priority)) return fail(res, 400, 'Invalid priority');

  // Only Director/HR may pin.
  const wantsPin = pinned && can(req.user.role, 'pin');
  const requiresApproval = needsApproval(req.user.role, priority);

  const notice = await Notice.create({
    title,
    body,
    category,
    priority,
    pinned: wantsPin,
    total,
    author: req.user.id,
    authorName: req.user.name,
    authorRole: req.user.role,
    date: todayIso(),
    status: requiresApproval ? 'pending' : 'published',
  });

  if (!requiresApproval) {
    emitNoticeCreated(notice.toJSON());
    await pushNotification({
      type: priority === 'critical' ? 'critical' : 'new_notice',
      text: `${req.user.name} posted "${title}"`,
      icon: priority === 'critical' ? 'bell-ringing' : 'pencil',
      color: priority === 'critical' ? '#FF4757' : '#FFA502',
      notice,
    });
  }

  return created(
    res,
    notice.toJSON(),
    requiresApproval ? 'Notice submitted for approval' : 'Notice published'
  );
});

// PUT /api/notices/:id  (author or moderator)
export const updateNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);
  if (!notice) return fail(res, 404, 'Notice not found');

  const isOwner = notice.author.toString() === req.user.id;
  if (!isOwner && !can(req.user.role, 'moderate')) return fail(res, 403, 'Not allowed to edit this notice');

  const fields = ['title', 'body', 'category', 'priority'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) notice[f] = req.body[f];
  });
  if (req.body.pinned !== undefined && can(req.user.role, 'pin')) notice.pinned = req.body.pinned;

  await notice.save();
  emitNoticeUpdated(notice.toJSON());
  return ok(res, notice.toJSON(), 'Notice updated');
});

// DELETE /api/notices/:id  (requires delete permission)
export const deleteNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);
  if (!notice) return fail(res, 404, 'Notice not found');

  await notice.deleteOne();
  emitNoticeDeleted(req.params.id);
  return ok(res, null, 'Notice deleted');
});

// POST /api/notices/:id/acknowledge  (toggles the current user's acknowledgement)
export const toggleAcknowledge = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);
  if (!notice) return fail(res, 404, 'Notice not found');

  const uid = req.user.id;
  const idx = notice.acknowledgements.findIndex((a) => a.toString() === uid);
  const wasAcked = idx !== -1;
  if (wasAcked) notice.acknowledgements.splice(idx, 1);
  else notice.acknowledgements.push(uid);
  await notice.save();

  emitNoticeUpdated(notice.toJSON());

  // Milestone: everyone acknowledged.
  if (!wasAcked && notice.acknowledgements.length >= notice.total) {
    await pushNotification({
      type: 'all_acked',
      text: `All members acknowledged "${notice.title}"`,
      icon: 'check',
      color: '#4ECDC4',
      notice,
    });
  }

  return ok(res, { acked: !wasAcked, count: notice.acknowledgements.length }, 'Acknowledgement updated');
});

// POST /api/notices/:id/comments
export const addComment = asyncHandler(async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) return fail(res, 400, 'Comment text is required');

  const notice = await Notice.findById(req.params.id);
  if (!notice) return fail(res, 404, 'Notice not found');

  notice.comments.push({ user: req.user.name, userId: req.user.id, text: text.trim() });
  await notice.save();

  const comment = notice.comments[notice.comments.length - 1];
  emitComment(notice.id, comment);
  await pushNotification({
    type: 'comment',
    text: `${req.user.name} commented on "${notice.title}"`,
    icon: 'message',
    color: '#7B68EE',
    notice,
  });

  return created(res, comment, 'Comment posted');
});

// --- Approval workflow -----------------------------------------------------

// GET /api/notices/approvals/pending  (requires approve permission)
export const listPending = asyncHandler(async (req, res) => {
  const pending = await Notice.find({ status: 'pending' }).lean({ virtuals: true });
  return ok(res, pending);
});

// POST /api/notices/:id/decision  { decision: 'approved' | 'rejected' }
export const decideNotice = asyncHandler(async (req, res) => {
  const { decision } = req.body;
  if (!['approved', 'rejected'].includes(decision)) return fail(res, 400, 'decision must be approved or rejected');

  const notice = await Notice.findById(req.params.id);
  if (!notice) return fail(res, 404, 'Notice not found');
  if (notice.status !== 'pending') return fail(res, 409, 'Notice is not awaiting approval');

  notice.status = decision === 'approved' ? 'published' : 'rejected';
  notice.approval = { decision, decidedBy: req.user.id, decidedAt: new Date() };
  await notice.save();

  // Notify the author over email + push.
  const author = await User.findById(notice.author);
  if (author) {
    await sendApprovalDecisionEmail(author, notice, decision);
    await sendPush({
      token: author.fcmToken,
      title: `Notice ${decision}`,
      body: `"${notice.title}" was ${decision}`,
      data: { noticeId: notice.id },
    });
  }

  if (decision === 'approved') {
    emitNoticeCreated(notice.toJSON());
    await pushNotification({
      type: 'new_notice',
      text: `"${notice.title}" was approved and published`,
      icon: 'pencil',
      color: '#FFA502',
      notice,
    });
  }

  return ok(res, notice.toJSON(), `Notice ${decision}`);
});
