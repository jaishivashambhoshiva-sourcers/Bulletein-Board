// Category management (admin panel): CRUD over notice categories.

import Category from '../models/Category.js';
import { ok, created, fail } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';

// GET /api/categories
export const listCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  return ok(res, categories);
});

// POST /api/categories  (requires admin permission)
export const createCategory = asyncHandler(async (req, res) => {
  const { name, color, description } = req.body;
  if (!name || !name.trim()) return fail(res, 400, 'Category name is required');
  const category = await Category.create({ name: name.trim(), color, description });
  return created(res, category, 'Category created');
});

// PUT /api/categories/:id
export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) return fail(res, 404, 'Category not found');
  return ok(res, category, 'Category updated');
});

// DELETE /api/categories/:id
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) return fail(res, 404, 'Category not found');
  return ok(res, null, 'Category deleted');
});
