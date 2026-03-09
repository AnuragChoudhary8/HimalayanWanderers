const express = require('express');
const router = express.Router();
const Trek = require('../models/Trek');

// All these routes should ideally be protected by an isAdmin middleware in production.
// For now, they are unprotected to allow easy frontend integration.

// GET /api/admin/treks — list all treks (including inactive ones)
router.get('/treks', async (req, res, next) => {
  try {
    const treks = await Trek.find().sort({ createdAt: -1 });
    res.json(treks);
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/treks/:id — get a specific trek by ID
router.get('/treks/:id', async (req, res, next) => {
  try {
    const trek = await Trek.findById(req.params.id);
    if (!trek) return res.status(404).json({ message: 'Trek not found' });
    res.json(trek);
  } catch (err) {
    next(err);
  }
});

// POST /api/admin/treks — create trek
router.post('/treks', async (req, res, next) => {
  try {
    const trek = await Trek.create(req.body);
    res.status(201).json(trek);
  } catch (err) {
    next(err);
  }
});

// PUT /api/admin/treks/:id — update trek
router.put('/treks/:id', async (req, res, next) => {
  try {
    const trek = await Trek.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!trek) return res.status(404).json({ message: 'Trek not found' });
    res.json(trek);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/admin/treks/:id — delete trek
router.delete('/treks/:id', async (req, res, next) => {
  try {
    const trek = await Trek.findByIdAndDelete(req.params.id);
    if (!trek) return res.status(404).json({ message: 'Trek not found' });
    res.json({ message: 'Trek deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
