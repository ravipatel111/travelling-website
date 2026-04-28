const Destination = require('../models/Destination');
const Package = require('../models/Package');

exports.getDestinations = async (req, res) => {
  try {
    const { featured } = req.query;
    const filter = featured === 'true' ? { featured: true } : {};
    const destinations = await Destination.find(filter).sort({ packageCount: -1 });
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getDestinationById = async (req, res) => {
  try {
    const dest = await Destination.findById(req.params.id);
    if (!dest) return res.status(404).json({ msg: 'Destination not found' });

    const packages = await Package.find({ country: new RegExp(dest.country, 'i'), isActive: true });
    res.json({ destination: dest, packages });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
