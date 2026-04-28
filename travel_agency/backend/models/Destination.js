const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  continent: { type: String, required: true },
  coverImage: { type: String, required: true },
  description: { type: String, required: true },
  climate: { type: String, default: '' },
  bestTimeToVisit: { type: String, default: '' },
  packageCount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Destination', DestinationSchema);
