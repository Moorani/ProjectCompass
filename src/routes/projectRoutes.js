const express = require('express');
const router = express.Router();
const projectService = require('../services/projectService');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  const projects = await projectService.getAllProjects(req.query);
  res.json({ success: true, count: projects.length, data: projects });
});

router.get('/:id', async (req, res) => {
  const project = await projectService.getProjectById(req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  res.json({ success: true, data: project });
});

router.post('/', requireAdmin, express.json(), async (req, res) => {
  const required = ['title', 'description', 'problem', 'targetUsers', 'difficulty', 'effort', 'categoryId'];
  for (const field of required) {
    if (!req.body?.[field]) {
      return res.status(400).json({ success: false, error: `Missing required field: ${field}` });
    }
  }
  const project = await projectService.createProject(req.body);
  res.status(201).json({ success: true, data: project });
});

router.put('/:id', requireAdmin, express.json(), async (req, res) => {
  if (!req.body || Array.isArray(req.body)) {
    return res.status(400).json({ success: false, error: 'Expected a JSON object' });
  }
  const project = await projectService.updateProject(req.params.id, req.body);
  res.json({ success: true, data: project });
});

router.delete('/:id', requireAdmin, async (req, res) => {
  await projectService.deleteProject(req.params.id);
  res.json({ success: true, message: 'Project deleted successfully' });
});

module.exports = router;
