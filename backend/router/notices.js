// Notice routes: feed/detail, CRUD, acknowledge, comments, approval queue.
// All routes require authentication; write actions are permission-gated.

import { Router } from 'express';
import {
  listNotices,
  getNotice,
  createNotice,
  updateNotice,
  deleteNotice,
  toggleAcknowledge,
  addComment,
  listPending,
  decideNotice,
} from '../controller/noticeController.js';
import { authenticate } from '../middleware/auth.js';
import { permit } from '../middleware/permit.js';

const router = Router();

router.use(authenticate);

// Approval queue (must be declared before "/:id" so it isn't shadowed).
router.get('/approvals/pending', permit('approve'), listPending);

router.get('/', listNotices);
router.post('/', permit('create'), createNotice);

router.get('/:id', getNotice);
router.put('/:id', updateNotice);
router.delete('/:id', permit('delete'), deleteNotice);

router.post('/:id/acknowledge', toggleAcknowledge);
router.post('/:id/comments', addComment);
router.post('/:id/decision', permit('approve'), decideNotice);

export default router;
