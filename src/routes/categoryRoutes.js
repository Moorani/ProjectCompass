const express = require('express');
const router = express.Router();
const categoryService = require('../services/categoryService');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  const categories = await categoryService.getAllCategories();
  res.json({ success: true, count: categories.length, data: categories });
});

router.get('/:id', async (req, res) => {
  const category = await categoryService.getCategoryById(req.params.id);
  if (!category) {
    return res.status(404).json({ success: false, error: 'Category not found' });
  }
  res.json({ success: true, data: category });
});

router.post('/', requireAdmin, express.json(), async (req, res) => {
  if (!req.body?.name) {
    return res.status(400).json({ success: false, error: 'Missing required field: name' });
  }
  const category = await categoryService.createCategory(req.body);
  res.status(201).json({ success: true, data: category });
});

router.put('/:id', requireAdmin, express.json(), async (req, res) => {
  if (!req.body || Array.isArray(req.body)) {
    return res.status(400).json({ success: false, error: 'Expected a JSON object' });
  }
  const category = await categoryService.updateCategory(req.params.id, req.body);
  res.json({ success: true, data: category });
});

router.delete('/:id', requireAdmin, async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  res.json({ success: true, message: 'Category deleted successfully' });
});

module.exports = router;
