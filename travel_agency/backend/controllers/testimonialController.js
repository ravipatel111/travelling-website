const Testimonial = require('../models/Testimonial');

exports.getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ featured: true }).limit(6);
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
