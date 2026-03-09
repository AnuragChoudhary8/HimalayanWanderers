const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  elevation: String,
  distance: String,
  duration: String,
});

const trekSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    region: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ['Easy', 'Moderate', 'Challenging', 'Extreme'],
      required: true,
    },
    duration: { type: Number, required: true }, // days
    maxAltitude: { type: String, required: true }, // e.g. "4,270m"
    bestSeason: [{ type: String }],
    startPoint: { type: String },
    endPoint: { type: String },
    price: { type: Number, required: true }, // in USD cents for Stripe
    priceDisplay: { type: String, required: true }, // e.g. "$499"
    groupSizeMax: { type: Number, default: 12 },
    images: [{ type: String }], // URLs
    coverImage: { type: String },
    itinerary: [itineraryDaySchema],
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    highlights: [{ type: String }],
    thingsToCarry: [{ type: String }],
    faqs: [
      {
        question: { type: String },
        answer: { type: String },
      },
    ],
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    popularityScore: { type: Number, default: 0 },
    availableDates: [
      {
        startDate: Date,
        endDate: Date,
        seatsTotal: { type: Number, default: 12 },
        seatsBooked: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

// Text index for search
trekSchema.index(
  { name: 'text', tagline: 'text', region: 'text', description: 'text' },
  { weights: { name: 10, tagline: 6, region: 4, description: 1 }, name: 'trek_text_index' }
);

module.exports = mongoose.model('Trek', trekSchema);
