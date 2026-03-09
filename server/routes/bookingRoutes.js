const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Trek = require('../models/Trek');

// Input validation helper
const validateBookingInput = (data) => {
  const errors = [];
  if (!data.trekId) errors.push('Trek ID is required');
  if (!data.firstName?.trim()) errors.push('First name is required');
  if (!data.lastName?.trim()) errors.push('Last name is required');
  if (!data.email?.match(/^\S+@\S+\.\S+$/)) errors.push('Valid email is required');
  if (!data.phone?.trim()) errors.push('Phone number is required');
  if (!data.selectedDate) errors.push('Trek date is required');
  if (!data.numberOfPeople || data.numberOfPeople < 1 || data.numberOfPeople > 12) {
    errors.push('Number of people must be between 1 and 12');
  }
  return errors;
};

// POST /api/bookings — create a booking (pending payment)
router.post('/', async (req, res, next) => {
  try {
    const errors = validateBookingInput(req.body);
    if (errors.length > 0) return res.status(400).json({ message: 'Validation failed', errors });

    const trek = await Trek.findById(req.body.trekId);
    if (!trek) return res.status(404).json({ message: 'Trek not found' });

    const totalAmount = trek.price * req.body.numberOfPeople;

    const booking = await Booking.create({
      trek: trek._id,
      trekName: trek.name,
      trekSlug: trek.slug,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      country: req.body.country || 'India',
      selectedDate: new Date(req.body.selectedDate),
      numberOfPeople: req.body.numberOfPeople,
      specialRequests: req.body.specialRequests || '',
      pricePerPerson: trek.price,
      totalAmount,
      currency: 'usd',
    });

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
});

// GET /api/bookings/:ref — get booking by reference
router.get('/ref/:ref', async (req, res, next) => {
  try {
    const booking = await Booking.findOne({ bookingRef: req.params.ref }).populate('trek', 'name slug coverImage');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    next(err);
  }
});

// GET /api/bookings — list bookings (admin)
router.get('/', async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('trek', 'name slug')
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(bookings);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
