const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    trek: { type: mongoose.Schema.Types.ObjectId, ref: 'Trek', required: true },
    trekName: { type: String, required: true },
    trekSlug: { type: String, required: true },

    // Lead trekker (primary contact)
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    country: { type: String, default: 'India' },

    // Trek details
    selectedDate: { type: Date, required: true },
    numberOfPeople: { type: Number, required: true, min: 1, max: 12 },
    specialRequests: { type: String },

    // Pricing
    pricePerPerson: { type: Number, required: true }, // in cents
    totalAmount: { type: Number, required: true }, // in cents
    currency: { type: String, default: 'usd' },

    // Payment
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    stripePaymentIntentId: { type: String },
    stripeSessionId: { type: String },
    paidAt: { type: Date },

    // Booking status
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },

    bookingRef: { type: String, unique: true },
  },
  { timestamps: true }
);

// Generate booking reference before save
bookingSchema.pre('save', function (next) {
  if (!this.bookingRef) {
    const year = new Date().getFullYear();
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    this.bookingRef = `HW-${year}-${rand}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
