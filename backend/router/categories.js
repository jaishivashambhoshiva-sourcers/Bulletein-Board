// Category routes: read for everyone, write for admins.

import { Router } from 'express';
import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controller/categoryController.js';
import { authenticate } from '../middleware/auth.js';
import { permit } from '../middleware/permit.js';

const router = Router();

router.use(authenticate);

router.get('/', listCategories);
router.post('/', permit('admin'), createCategory);
router.put('/:id', permit('admin'), updateCategory);
router.delete('/:id', permit('admin'), deleteCategory);

export default router;
