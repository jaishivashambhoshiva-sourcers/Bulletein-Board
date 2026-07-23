// Notification routes: feed listing and mark-as-read.

import { Router } from 'express';
import { listNotifications, markRead } from '../controller/notificationController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', listNotifications);
router.patch('/:id/read', markRead);

export default router;
