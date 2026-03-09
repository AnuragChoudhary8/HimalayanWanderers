const express = require('express');
const router = express.Router();
const Trek = require('../models/Trek');

// GET /api/treks — list with search & filters
router.get('/', async (req, res, next) => {
  try {
    const { search, difficulty, region, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;

    const query = { isActive: true };

    if (search) {
      query.$text = { $search: search };
    }
    if (difficulty) query.difficulty = difficulty;
    if (region) query.region = new RegExp(region, 'i');
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }

    let sortOption = { popularityScore: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'duration') sortOption = { duration: 1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Trek.countDocuments(query);
    const treks = await Trek.find(query)
      .select('name slug tagline region difficulty duration price priceDisplay coverImage isFeatured popularityScore maxAltitude bestSeason highlights')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      treks,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/treks/featured — homepage featured treks
router.get('/featured', async (req, res, next) => {
  try {
    const currentMonth = new Date().toLocaleString('default', { month: 'long' });

    const featured = await Trek.find({ isActive: true, isFeatured: true })
      .select('name slug tagline region difficulty duration price priceDisplay coverImage popularityScore maxAltitude highlights bestSeason')
      .sort({ popularityScore: -1 })
      .limit(3);

    const needed = 6 - featured.length;
    const featuredIds = featured.map((t) => t._id);

    const additional = await Trek.find({
      isActive: true,
      _id: { $nin: featuredIds },
    })
      .select('name slug tagline region difficulty duration price priceDisplay coverImage popularityScore maxAltitude highlights bestSeason')
      .sort({ popularityScore: -1 })
      .limit(needed);

    res.json([...featured, ...additional]);
  } catch (err) {
    next(err);
  }
});

// GET /api/treks/:slug — single trek detail
router.get('/:slug', async (req, res, next) => {
  try {
    const trek = await Trek.findOne({ slug: req.params.slug, isActive: true });
    if (!trek) return res.status(404).json({ message: 'Trek not found' });
    res.json(trek);
  } catch (err) {
    next(err);
  }
});

// POST /api/treks — create trek (admin only — add auth middleware in production)
router.post('/', async (req, res, next) => {
  try {
    const trek = await Trek.create(req.body);
    res.status(201).json(trek);
  } catch (err) {
    next(err);
  }
});

// PUT /api/treks/:id — update trek
router.put('/:id', async (req, res, next) => {
  try {
    const trek = await Trek.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!trek) return res.status(404).json({ message: 'Trek not found' });
    res.json(trek);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
