// Aggregates every feature router under a single /api mount point.

import { Router } from 'express';
import authRouter from './auth.js';
import noticeRouter from './notices.js';
import userRouter from './users.js';
import categoryRouter from './categories.js';
import notificationRouter from './notifications.js';
import analyticsRouter from './analytics.js';

const router = Router();

router.get('/health', (req, res) => res.json({ success: true, status: 'ok' }));

router.use('/auth', authRouter);
router.use('/notices', noticeRouter);
router.use('/users', userRouter);
router.use('/categories', categoryRouter);
router.use('/notifications', notificationRouter);
router.use('/analytics', analyticsRouter);

export default router;
