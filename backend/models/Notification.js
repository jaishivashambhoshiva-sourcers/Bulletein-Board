// Notification schema: an activity event that links to a notice. A null
// recipient means the event is broadcast to the whole team.

import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['new_notice', 'pinned', 'ack', 'comment', 'critical', 'all_acked', 'approval'],
      required: true,
    },
    text: { type: String, required: true },
    icon: { type: String, default: 'bell' },
    color: { type: String, default: '#C9A96E' },
    notice: { type: mongoose.Schema.Types.ObjectId, ref: 'Notice' },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, createdAt: -1 });

export default mongoose.model('Notification', notificationSchema);
