// Auth routes: register, login, current user, preferences, logout.

import { Router } from 'express';
import { register, login, me, updatePreferences, logout } from '../controller/authController.js';
import { authenticate } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.get('/me', authenticate, me);
router.patch('/preferences', authenticate, updatePreferences);
router.post('/logout', authenticate, logout);

export default router;
