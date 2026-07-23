// Analytics routes: engagement overview (Director/Admin only).

import { Router } from 'express';
import { overview } from '../controller/analyticsController.js';
import { authenticate } from '../middleware/auth.js';
import { permit } from '../middleware/permit.js';

const router = Router();

router.use(authenticate);

router.get('/overview', permit('analytics'), overview);

export default router;
