const Package = require('../models/Package');

// GET /api/packages  — supports: category, continent, country, minPrice, maxPrice,
//                                duration, featured, search, sort
exports.getPackages = async (req, res) => {
  try {
    const { category, continent, country, minPrice, maxPrice,
            duration, featured, search, sort } = req.query;

    const filter = { isActive: true };

    if (category)         filter.category  = category;
    if (continent)        filter.continent = continent;
    if (country)          filter.country   = new RegExp(country, 'i');
    if (featured === 'true') filter.featured = true;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // duration filter: show packages whose duration <= requested days
    if (duration) filter.duration = { $lte: Number(duration) };

    if (search) {
      filter.$or = [
        { title:       new RegExp(search, 'i') },
        { destination: new RegExp(search, 'i') },
        { country:     new RegExp(search, 'i') },
        { category:    new RegExp(search, 'i') },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc')  sortOption = { price:  1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'rating')     sortOption = { rating: -1 };
    if (sort === 'duration')   sortOption = { duration: 1 };

    const packages = await Package.find(filter).sort(sortOption).lean();
    res.json(packages);
  } catch (err) {
    console.error('getPackages error:', err);
    res.status(500).json({ msg: 'Server error fetching packages' });
  }
};

// GET /api/packages/:slug
exports.getPackageBySlug = async (req, res) => {
  try {
    const pkg = await Package.findOne({ slug: req.params.slug, isActive: true }).lean();
    if (!pkg) return res.status(404).json({ msg: 'Package not found' });
    res.json(pkg);
  } catch (err) {
    console.error('getPackageBySlug error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};
