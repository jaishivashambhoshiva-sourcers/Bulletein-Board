// Notice schema. Comments and acknowledgements are embedded/tracked here; the
// approval sub-document records the review decision. Virtuals expose the acked
// count and total so API responses match the frontend's card shape.

import mongoose from 'mongoose';
import { CATEGORIES, PRIORITIES, NOTICE_STATUSES } from '../config/constants.js';

const commentSchema = new mongoose.Schema(
  {
    user: { type: String, required: true }, // display name snapshot
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    category: { type: String, enum: CATEGORIES, default: 'General' },
    priority: { type: String, enum: PRIORITIES, default: 'normal' },

    // Author identity — ref plus snapshots so cards render without a populate.
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },

    // Publication date (YYYY-MM-DD) — kept as a string to match calendar keys.
    date: { type: String, required: true },

    pinned: { type: Boolean, default: false },
    status: { type: String, enum: NOTICE_STATUSES, default: 'published' },

    // Users who acknowledged; `total` is the expected audience size.
    acknowledgements: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    total: { type: Number, default: 10 },

    comments: [commentSchema],

    approval: {
      decision: { type: String, enum: ['approved', 'rejected'], default: undefined },
      decidedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      decidedAt: { type: Date },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Number of acknowledgements — surfaced as `acked` to match the frontend.
noticeSchema.virtual('acked').get(function ackedCount() {
  return this.acknowledgements ? this.acknowledgements.length : 0;
});

noticeSchema.index({ date: -1 });
noticeSchema.index({ category: 1, status: 1 });

export default mongoose.model('Notice', noticeSchema);
