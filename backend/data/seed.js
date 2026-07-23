// Seeding script: wipes and repopulates the database with demo users, categories
// and notices. Run with `npm run seed`.
//
// Every seeded user gets the same password (SEED_DEFAULT_PASSWORD from .env) so
// you can log in immediately — e.g. raj@avadeti.com / Password123!

import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { env } from '../config/env.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Notice from '../models/Notice.js';
import Notification from '../models/Notification.js';
import { USERS, CATEGORIES, NOTICES } from './seedData.js';
import { todayIso } from '../helpers/validate.js';

async function seed() {
  await connectDB();

  // eslint-disable-next-line no-console
  console.log('[seed] Clearing existing collections...');
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Notice.deleteMany({}),
    Notification.deleteMany({}),
  ]);

  // Users — created one-by-one so the password-hashing pre-save hook runs.
  const usersByEmail = {};
  for (const u of USERS) {
    // eslint-disable-next-line no-await-in-loop
    const doc = await User.create({ ...u, password: env.seedDefaultPassword });
    usersByEmail[u.email] = doc;
  }
  // eslint-disable-next-line no-console
  console.log(`[seed] Inserted ${USERS.length} users`);

  await Category.insertMany(CATEGORIES);
  // eslint-disable-next-line no-console
  console.log(`[seed] Inserted ${CATEGORIES.length} categories`);

  // Notices — resolve author email to a user, and turn ackedCount into that many
  // real acknowledgement references so virtuals/analytics compute correctly.
  const allUserIds = Object.values(usersByEmail).map((u) => u._id);
  for (const n of NOTICES) {
    const author = usersByEmail[n.authorEmail];
    const acknowledgements = allUserIds.slice(0, n.ackedCount);
    const comments = n.comments.map((c) => {
      const cu = usersByEmail[Object.keys(usersByEmail).find((e) => usersByEmail[e].name === c.user)] || author;
      return { user: c.user, userId: cu?._id, text: c.text };
    });
    // eslint-disable-next-line no-await-in-loop
    await Notice.create({
      title: n.title,
      body: n.body,
      category: n.category,
      priority: n.priority,
      author: author._id,
      authorName: author.name,
      authorRole: author.role,
      date: n.date || todayIso(),
      pinned: n.pinned,
      total: n.total,
      status: 'published',
      acknowledgements,
      comments,
    });
  }
  // eslint-disable-next-line no-console
  console.log(`[seed] Inserted ${NOTICES.length} notices`);

  // eslint-disable-next-line no-console
  console.log('\n[seed] Done. Demo login: raj@avadeti.com / ' + env.seedDefaultPassword);
  await mongoose.connection.close();
  process.exit(0);
}

seed().catch(async (err) => {
  // eslint-disable-next-line no-console
  console.error('[seed] Failed:', err);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
