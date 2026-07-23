// User schema: identity, role, presence status, hashed password and preferences.

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { ROLES } from '../config/constants.js';

const preferencesSchema = new mongoose.Schema(
  {
    notifications: {
      push: { type: Boolean, default: true },
      emailDigest: { type: Boolean, default: true },
      commentReplies: { type: Boolean, default: true },
      approvalRequests: { type: Boolean, default: false },
    },
    display: {
      compactCards: { type: Boolean, default: false },
      readReceipts: { type: Boolean, default: true },
      commentPreviews: { type: Boolean, default: true },
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'Team member' },
    status: { type: String, enum: ['online', 'away', 'offline'], default: 'offline' },
    fcmToken: { type: String, default: '' },
    preferences: { type: preferencesSchema, default: () => ({}) },
  },
  { timestamps: true }
);

// Hash the password whenever it is set/changed.
userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Never leak the password hash in JSON responses.
userSchema.methods.toJSON = function toJSON() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.model('User', userSchema);
