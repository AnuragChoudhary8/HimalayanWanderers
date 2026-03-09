const express = require('express');
const router = express.Router();
const stripe = require('../config/stripe');
const Booking = require('../models/Booking');

// POST /api/payments/create-payment-intent
router.post('/create-payment-intent', async (req, res, next) => {
  try {
    const { bookingId } = req.body;
    if (!bookingId) return res.status(400).json({ message: 'Booking ID is required' });

    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({ message: 'Booking already paid' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: booking.totalAmount, // already in cents
      currency: booking.currency,
      metadata: {
        bookingId: booking._id.toString(),
        bookingRef: booking.bookingRef,
        trekName: booking.trekName,
        customerEmail: booking.email,
      },
      receipt_email: booking.email,
    });

    // Save payment intent ID to booking
    booking.stripePaymentIntentId = paymentIntent.id;
    await booking.save();

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    next(err);
  }
});

// POST /api/payments/webhook — Stripe webhook handler
router.post('/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle events
  if (event.type === 'payment_intent.succeeded') {
    const pi = event.data.object;
    try {
      const booking = await Booking.findOne({ stripePaymentIntentId: pi.id });
      if (booking) {
        booking.paymentStatus = 'paid';
        booking.status = 'confirmed';
        booking.paidAt = new Date();
        await booking.save();
        console.log(`✅ Booking ${booking.bookingRef} confirmed via webhook`);
      }
    } catch (err) {
      console.error('Error updating booking after webhook:', err);
    }
  }

  if (event.type === 'payment_intent.payment_failed') {
    const pi = event.data.object;
    try {
      const booking = await Booking.findOne({ stripePaymentIntentId: pi.id });
      if (booking) {
        booking.paymentStatus = 'failed';
        await booking.save();
      }
    } catch (err) {
      console.error('Error updating failed booking:', err);
    }
  }

  res.json({ received: true });
});

// POST /api/payments/confirm — confirm payment from frontend
router.post('/confirm', async (req, res, next) => {
  try {
    const { paymentIntentId } = req.body;
    if (!paymentIntentId) return res.status(400).json({ message: 'PaymentIntent ID required' });

    const pi = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (pi.status === 'succeeded') {
      const booking = await Booking.findOne({ stripePaymentIntentId: paymentIntentId });
      if (booking) {
        booking.paymentStatus = 'paid';
        booking.status = 'confirmed';
        booking.paidAt = new Date();
        await booking.save();
        return res.json({ success: true, booking });
      }
    }

    res.status(400).json({ success: false, message: 'Payment not completed' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
