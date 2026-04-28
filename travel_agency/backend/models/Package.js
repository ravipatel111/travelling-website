const mongoose = require('mongoose');

const ItineraryDaySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  meals: [{ type: String, enum: ['Breakfast', 'Lunch', 'Dinner'] }],
  accommodation: { type: String, default: '' },
}, { _id: false });

const PackageSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  destination: { type: String, required: true },
  country: { type: String, required: true },
  continent: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: ['Adventure', 'Family', 'Honeymoon', 'Cultural', 'Beach', 'Wildlife', 'City', 'Pilgrimage']
  },
  price: { type: Number, required: true },          // stored as number, e.g. 5420
  duration: { type: Number, required: true },        // number of days
  groupSize: { type: Number, default: 15 },
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'Hard'], default: 'Easy' },
  languages: [{ type: String }],
  images: [{ type: String }],                        // array of image URLs
  coverImage: { type: String, required: true },
  highlights: [{ type: String }],
  inclusions: [{ type: String }],
  exclusions: [{ type: String }],
  itinerary: [ItineraryDaySchema],
  rating: { type: Number, default: 4.5, min: 1, max: 5 },
  reviewCount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  badge: { type: String, default: '' },             // 'Best Seller', 'New', 'Limited Seats'
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Package', PackageSchema);
