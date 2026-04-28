require('dotenv').config();
const mongoose = require('mongoose');
const Package = require('./models/Package');
const Destination = require('./models/Destination');
const Testimonial = require('./models/Testimonial');

const packages = [
  {
    title: 'Rome & Vatican Escape',
    slug: 'rome-vatican-escape',
    destination: 'Rome', country: 'Italy', continent: 'Europe',
    category: 'Cultural',
    price: 54200, duration: 10, groupSize: 12,
    difficulty: 'Easy', languages: ['English', 'Italian'],
    coverImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: ['Private Colosseum tour', 'Vatican Museums skip-the-line', 'Gondola ride', 'Tuscan wine tasting', 'Pizza-making class'],
    inclusions: ['Return flights', '4-star hotel (9 nights)', 'Daily breakfast', 'Expert English guide', 'Airport transfers', 'City tour'],
    exclusions: ['Travel insurance', 'Personal expenses', 'Optional excursions', 'Visa fees'],
    itinerary: [
      { day: 1, title: 'Arrival in Rome', description: 'Welcome to the Eternal City! Transfer to hotel, evening orientation walk through the historic centre.', meals: ['Dinner'], accommodation: 'Hotel Romanico Palace' },
      { day: 2, title: 'Ancient Rome', description: 'Private guided tour of the Colosseum, Roman Forum, and Palatine Hill. Afternoon visit to Circus Maximus.', meals: ['Breakfast'], accommodation: 'Hotel Romanico Palace' },
      { day: 3, title: 'Vatican & Sistine Chapel', description: 'Skip-the-line entry to Vatican Museums and Sistine Chapel. Guided tour of St. Peter\'s Basilica and Square.', meals: ['Breakfast', 'Lunch'], accommodation: 'Hotel Romanico Palace' },
      { day: 4, title: 'Trastevere & Piazzas', description: 'Explore the charming Trastevere neighbourhood, Piazza Navona, and Campo de\' Fiori.', meals: ['Breakfast'], accommodation: 'Hotel Romanico Palace' },
      { day: 5, title: 'Day Trip to Florence', description: 'High-speed train to Florence. Visit the Uffizi Gallery, Ponte Vecchio, and Piazzale Michelangelo.', meals: ['Breakfast'], accommodation: 'Hotel Romanico Palace' },
    ],
    rating: 4.9, reviewCount: 234, featured: true, badge: 'Best Seller',
  },
  {
    title: 'London & Beyond',
    slug: 'london-beyond',
    destination: 'London', country: 'United Kingdom', continent: 'Europe',
    category: 'City',
    price: 42000, duration: 12, groupSize: 15,
    difficulty: 'Easy', languages: ['English'],
    coverImage: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: ['Buckingham Palace changing of guard', 'Tower of London Crown Jewels', 'Thames river cruise', 'Day trip to Stonehenge', 'West End show'],
    inclusions: ['Return flights', '4-star hotel (11 nights)', 'Oyster travel card', 'Expert guide', 'Airport transfers', 'Westminster walking tour'],
    exclusions: ['Travel insurance', 'Personal meals', 'Optional activities'],
    itinerary: [
      { day: 1, title: 'Arrival in London', description: 'Arrive at Heathrow, transfer to hotel in central London. Evening free to explore Oxford Street.', meals: ['Dinner'], accommodation: 'Strand Palace Hotel' },
      { day: 2, title: 'Royal London', description: 'Buckingham Palace, St. James\'s Park, Horse Guards Parade, and the Changing of the Guard ceremony.', meals: ['Breakfast'], accommodation: 'Strand Palace Hotel' },
      { day: 3, title: 'Historic London', description: 'Tower of London, Tower Bridge, Borough Market food tour, Shakespeare\'s Globe Theatre.', meals: ['Breakfast', 'Lunch'], accommodation: 'Strand Palace Hotel' },
    ],
    rating: 4.7, reviewCount: 189, featured: true, badge: 'New',
  },
  {
    title: 'Full Europe Grand Tour',
    slug: 'full-europe-grand-tour',
    destination: 'Multiple Cities', country: 'Europe', continent: 'Europe',
    category: 'Cultural',
    price: 150000, duration: 28, groupSize: 10,
    difficulty: 'Moderate', languages: ['English', 'French', 'German'],
    coverImage: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: ['Eiffel Tower dinner', 'Swiss Alps train ride', 'Amsterdam canal cruise', 'Prague Castle tour', 'Barcelona architecture walk'],
    inclusions: ['All flights & trains', '4-star hotels', 'Daily breakfast', 'Expert multi-lingual guide', 'All transfers'],
    exclusions: ['Travel insurance', 'Personal expenses', 'Lunch & dinner'],
    itinerary: [
      { day: 1, title: 'Paris — Arrival', description: 'Arrive in the City of Light. Check into hotel. Evening Seine river cruise.', meals: ['Dinner'], accommodation: 'Hotel du Louvre' },
      { day: 4, title: 'Amsterdam', description: 'Arrive in Amsterdam by train. Canal boat tour, Anne Frank House, Rijksmuseum.', meals: ['Breakfast'], accommodation: 'Hotel V Nesplein' },
      { day: 8, title: 'Berlin', description: 'Arrive in Berlin. Brandenburg Gate, Berlin Wall Memorial, Checkpoint Charlie.', meals: ['Breakfast'], accommodation: 'Hotel de Rome' },
    ],
    rating: 4.8, reviewCount: 312, featured: true, badge: 'Limited Seats',
  },
  {
    title: 'Bali Serenity Escape',
    slug: 'bali-serenity-escape',
    destination: 'Bali', country: 'Indonesia', continent: 'Asia',
    category: 'Beach',
    price: 35000, duration: 8, groupSize: 12,
    difficulty: 'Easy', languages: ['English', 'Indonesian'],
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571401835393-8c98277d2584?auto=format&fit=crop&w=800&q=80',
    ],
    highlights: ['Tanah Lot sunset', 'Ubud rice terrace trek', 'Traditional Kecak dance', 'Snorkeling at Nusa Penida', 'Balinese cooking class'],
    inclusions: ['Return flights', 'Villa stay (7 nights)', 'Daily breakfast', 'Airport transfers', 'All entrance fees'],
    exclusions: ['Travel insurance', 'Personal expenses', 'Optional spa treatments'],
    itinerary: [
      { day: 1, title: 'Arrival in Bali', description: 'Arrive at Ngurah Rai Airport. Transfer to villa in Seminyak. Sunset at Ku De Ta beach.', meals: ['Dinner'], accommodation: 'Villa Samadhana' },
      { day: 2, title: 'Ubud Cultural Day', description: 'Tegalalang rice terraces, Monkey Forest, traditional market, and Kecak fire dance at sunset.', meals: ['Breakfast', 'Lunch'], accommodation: 'Villa Samadhana' },
    ],
    rating: 4.8, reviewCount: 156, featured: true, badge: 'Best Seller',
  },
  {
    title: 'Rajasthan Royal Journey',
    slug: 'rajasthan-royal-journey',
    destination: 'Rajasthan', country: 'India', continent: 'Asia',
    category: 'Cultural',
    price: 28000, duration: 9, groupSize: 16,
    difficulty: 'Easy', languages: ['English', 'Hindi'],
    coverImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'],
    highlights: ['Jaipur City Palace', 'Mehrangarh Fort Jodhpur', 'Desert camel safari', 'Jaisalmer golden fort', 'Pushkar lake sunset'],
    inclusions: ['All trains & transfers', 'Heritage hotels (8 nights)', 'Daily breakfast', 'Expert local guide', 'Camel safari'],
    exclusions: ['Flights to/from Jaipur', 'Travel insurance', 'Personal expenses'],
    itinerary: [
      { day: 1, title: 'Jaipur — Pink City', description: 'Arrive in Jaipur. City Palace, Jantar Mantar, and the iconic Hawa Mahal.', meals: ['Dinner'], accommodation: 'Samode Haveli' },
      { day: 3, title: 'Jodhpur — Blue City', description: 'Mehrangarh Fort, Jaswant Thada, and the vibrant Sardar Market.', meals: ['Breakfast', 'Lunch'], accommodation: 'Raas Jodhpur' },
    ],
    rating: 4.6, reviewCount: 98, featured: false, badge: '',
  },
  {
    title: 'Maldives Honeymoon Paradise',
    slug: 'maldives-honeymoon-paradise',
    destination: 'Maldives', country: 'Maldives', continent: 'Asia',
    category: 'Honeymoon',
    price: 95000, duration: 7, groupSize: 2,
    difficulty: 'Easy', languages: ['English'],
    coverImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80'],
    highlights: ['Overwater bungalow stay', 'Private beach dinner', 'Snorkeling with manta rays', 'Sunset dolphin cruise', 'Couples spa'],
    inclusions: ['Seaplane transfers', 'Overwater villa (6 nights)', 'All meals', 'Water sports', 'Couples sunset cruise'],
    exclusions: ['International flights', 'Travel insurance', 'Personal purchases'],
    itinerary: [
      { day: 1, title: 'Arrival & Welcome', description: 'Arrive in Malé, seaplane transfer to resort. Welcome drinks and sunset from your private deck.', meals: ['Dinner'], accommodation: 'Overwater Villa' },
    ],
    rating: 5.0, reviewCount: 67, featured: true, badge: 'Honeymoon Special',
  },
];

const destinations = [
  { name: 'Rome', country: 'Italy', continent: 'Europe', packageCount: 2, featured: true, coverImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80', description: 'The Eternal City, filled with ancient wonders, incredible cuisine and timeless art.', climate: 'Mediterranean', bestTimeToVisit: 'April–June, September–October' },
  { name: 'London', country: 'United Kingdom', continent: 'Europe', packageCount: 1, featured: true, coverImage: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=600&q=80', description: 'A world-class city blending royal heritage with cutting-edge culture and dining.', climate: 'Temperate', bestTimeToVisit: 'May–September' },
  { name: 'Bali', country: 'Indonesia', continent: 'Asia', packageCount: 1, featured: true, coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80', description: 'Island of the Gods — lush rice terraces, pristine beaches and vibrant Hindu culture.', climate: 'Tropical', bestTimeToVisit: 'April–October' },
  { name: 'Maldives', country: 'Maldives', continent: 'Asia', packageCount: 1, featured: true, coverImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80', description: 'Crystal-clear lagoons, overwater bungalows and the world\'s finest marine life.', climate: 'Tropical', bestTimeToVisit: 'November–April' },
  { name: 'Rajasthan', country: 'India', continent: 'Asia', packageCount: 1, featured: false, coverImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80', description: 'Land of maharajas — majestic forts, colourful bazaars and golden desert landscapes.', climate: 'Arid', bestTimeToVisit: 'October–March' },
];

const testimonials = [
  { name: 'Priya Sharma', location: 'Mumbai, India', role: 'Software Engineer', rating: 5, review: 'The Rome package was absolutely magical. Every detail was taken care of — from the skip-the-line Vatican entry to the cooking class. Best trip of my life!', packageName: 'Rome & Vatican Escape', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', featured: true },
  { name: 'Rahul Mehta', location: 'Ahmedabad, India', role: 'Business Owner', rating: 5, review: 'We took the Maldives Honeymoon package and it was pure paradise. The overwater villa, the private beach dinner — everything was perfect for our honeymoon.', packageName: 'Maldives Honeymoon Paradise', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', featured: true },
  { name: 'Anjali Patel', location: 'Delhi, India', role: 'Teacher', rating: 4, review: 'Bali was breathtaking. The itinerary struck a perfect balance between cultural experiences and relaxation. The guide was knowledgeable and friendly.', packageName: 'Bali Serenity Escape', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=150&q=80', featured: true },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/travel_agency');
    console.log('Connected to MongoDB');

    await Package.deleteMany({});
    await Destination.deleteMany({});
    await Testimonial.deleteMany({});

    await Package.insertMany(packages);
    await Destination.insertMany(destinations);
    await Testimonial.insertMany(testimonials);

    console.log('✅ Seed complete — packages, destinations, testimonials inserted');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
