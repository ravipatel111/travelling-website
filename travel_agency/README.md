# Jadoo Travel Agency Website

A full-stack travel agency showcase website — no booking system, just a beautiful platform to display packages, destinations, and company info.

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Vite, React Router v6     |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB + Mongoose                  |
| Auth     | JWT, Google OAuth, Facebook OAuth   |
| Styling  | Custom CSS (Poppins + Volkhov fonts)|

---

## Project Structure

```
travel_agency/
├── backend/
│   ├── controllers/     authController, packageController, destinationController, testimonialController, contactController
│   ├── middleware/      verifyToken.js
│   ├── models/          User, Package, Destination, Testimonial, Contact
│   ├── routes/          auth.js, packages.js, destinations.js, misc.js
│   ├── server.js
│   ├── seed.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/  Navbar, Footer, Hero, Services, FeaturedPackages,
    │   │                Destinations, TripSteps, Testimonials, Newsletter,
    │   │                PackageCard, AuthModal
    │   ├── pages/       Home, Packages, PackageDetail, DestinationsPage,
    │   │                About, Contact
    │   ├── context/     AuthContext.jsx
    │   ├── hooks/       useFetch.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Setup Instructions

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — fill in your MongoDB URI, JWT secret, Google Client ID
npm run dev
```

Seed the database with sample packages:
```bash
npm run seed
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env — add VITE_GOOGLE_CLIENT_ID and VITE_WHATSAPP_NUMBER
npm run dev
```

Open http://localhost:5173

---

## Environment Variables

### Backend `.env`
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/travel_agency
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
GOOGLE_CLIENT_ID=your_google_client_id
CLIENT_URL=http://localhost:5173
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_WHATSAPP_NUMBER=919876543210
VITE_AGENCY_PHONE=+91 98765 43210
```

---

## Pages

| Route               | Description                        |
|---------------------|------------------------------------|
| `/`                 | Homepage with hero, features, packages, destinations, steps, testimonials |
| `/packages`         | All packages with filters (category, duration, price, search) |
| `/packages/:slug`   | Full package detail — gallery, itinerary, inclusions, WhatsApp CTA |
| `/destinations`     | All destinations grid              |
| `/destinations/:id` | Single destination with its packages |
| `/about`            | Company story, team, stats         |
| `/contact`          | Contact form + WhatsApp link       |

---

## API Endpoints

| Method | Route                        | Description                    |
|--------|------------------------------|--------------------------------|
| POST   | /api/auth/register           | Register with email/password   |
| POST   | /api/auth/login              | Login with email/password      |
| POST   | /api/auth/google             | Google OAuth login             |
| GET    | /api/auth/me                 | Get logged-in user (protected) |
| GET    | /api/packages                | All packages (with filters)    |
| GET    | /api/packages/:slug          | Single package by slug         |
| GET    | /api/destinations            | All destinations               |
| GET    | /api/destinations/:id        | Single destination + packages  |
| GET    | /api/testimonials            | Featured testimonials          |
| POST   | /api/contact                 | Submit contact form            |
