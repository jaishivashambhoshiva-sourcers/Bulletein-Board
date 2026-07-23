// User routes: roster listing, role changes (admin), and own presence status.

import { Router } from 'express';
import { listUsers, changeRole, updateStatus } from '../controller/userController.js';
import { authenticate } from '../middleware/auth.js';
import { permit } from '../middleware/permit.js';

const router = Router();

router.use(authenticate);

router.get('/', listUsers);
router.patch('/status', updateStatus);
router.patch('/:id/role', permit('admin'), changeRole);

export default router;
