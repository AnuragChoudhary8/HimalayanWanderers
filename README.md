# ✧ Aurum | Bespoke Travel Collections

A production-ready full-stack MERN application representing a luxury, bespoke travel portal. The application includes a premium customer-facing frontend and a secure admin dashboard for managing travel collections.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, React Router 6, React Stripe.js |
| Backend | Node.js, Express.js, Helmet, express-rate-limit |
| Database | MongoDB + Mongoose |
| Payments | Stripe (PaymentIntents + Webhooks) |
| Styles | Custom CSS Design System (no UI library dependency) |
| Images | Unsplash (placeholder) → Cloudinary in production |
| Deployment | Vercel (client) + Render.com (server) |

---

## Project Structure

```
himalayan-wanderers/
├── client/               # React SPA
│   ├── src/
│   │   ├── api/          # Axios API calls
│   │   ├── components/   # Navbar, Footer, TrekCard
│   │   ├── context/      # BookingContext
│   │   ├── pages/        # Home, Treks, TrekDetail, Checkout, About, FAQ, Contact
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css     # Design system CSS variables
│   └── vite.config.js
│
└── server/               # Express API
    ├── config/           # db.js, stripe.js
    ├── data/             # seed.js (5 treks)
    ├── middleware/       # errorHandler.js
    ├── models/           # Trek.js, Booking.js
    ├── routes/           # trekRoutes, bookingRoutes, paymentRoutes, adminRoutes
    └── server.js
```

---

## Quick Start

### 1. Install dependencies
```bash
npm install                    # root (concurrently)
cd server && npm install
cd ../client && npm install
```

### 2. Configure environment variables

**server/.env** (copy from server/.env.example)
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/himalayan-wanderers
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLIENT_URL=http://localhost:5173
```

**client/.env** (copy from client/.env.example)
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### 3. Seed the database
```bash
cd server && npm run seed
```
This creates sample travel collections.

### 4. Run in development
```bash
# From root:
npm run dev
# OR separately:
cd server && npm run dev    # runs on :5000
cd client && npm run dev    # runs on :5173
```

---

## API Endpoints

### Treks (Collections)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/treks | List all active destinations (with search + filters) |
| GET | /api/treks/featured | Homepage signature collections |
| GET | /api/treks/:slug | Single destination by slug |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/bookings | Create a booking / reservation |
| GET | /api/bookings/ref/:ref | Get booking by reference ID |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/payments/create-payment-intent | Create Stripe PaymentIntent |
| POST | /api/payments/confirm | Confirm payment from frontend |
| POST | /api/payments/webhook | Stripe webhook handler |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/treks | List all destinations (admin restricted view) |
| GET | /api/admin/treks/:id | Get single destination data |
| POST | /api/admin/treks | Create new destination |
| PUT | /api/admin/treks/:id | Edit existing destination |
| DELETE| /api/admin/treks/:id | Remove a destination |

---

## Stripe Integration

The app uses **Stripe PaymentIntents** flow:

1. User fills traveler details → `POST /api/bookings` creates a pending booking
2. `POST /api/payments/create-payment-intent` creates a PaymentIntent with booking metadata
3. Frontend renders `<PaymentElement />` with the `clientSecret`
4. User completes payment → `stripe.confirmPayment()` called
5. `POST /api/payments/confirm` verifies and updates booking to `confirmed`
6. Webhooks handle async confirmation at `/api/payments/webhook`

**Test card numbers:**
- Success: `4242 4242 4242 4242`
- Requires auth: `4000 0025 0000 3155`
- Decline: `4000 0000 0000 9995`

---

## Frontend Pages

### Public Facing
| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, Features, Signature Collections, Testimonials |
| `/treks` | Collections | Destination Listing — Search, Filter, Sort |
| `/treks/:slug` | Trek Detail | Destination Page — Gallery, Bespoke Itinerary, Sidebar |
| `/checkout` | Checkout | Multi-step Authorization with Stripe |
| `/about` | Heritage | Brand Heritage, Artisan Collective, Values |
| `/faq` | Concierge | Elite Concierge FAQ |
| `/contact` | Inquiry | Private Inquiry Form |

### Admin Dashboard
| Route | Page | Description |
|-------|------|-------------|
| `/admin` | Dashboard | KPI overview |
| `/admin/treks` | Trek List | Table listing with management actions |
| `/admin/treks/new` | Trek Form | Creation interface with JSON editing |
| `/admin/treks/edit/:id` | Trek Form | Editing interface |

---

## Design System

The application enforces a dark, luxury "Aurum" aesthetic utilizing CSS variables defined in `client/src/index.css`.

Colors:
- `--black`: `#0a0a0a` (primary background structure)
- `--charcoal-dark`: `#1a1a1a` (cards, offset elements)
- `--aurum-gold`: `#d4af37` (primary accent, buttons, luxury touches)
- `--white`: `#ffffff` (high-contrast text)

Fonts: **Playfair Display** (display/headings) + **Inter** (body) + **DM Sans** (accents)

---

## Deployment

### Vercel (Frontend)
1. Connect GitHub repo to Vercel
2. Set build dir to `client`, build command `npm run build`
3. Add env variables: `VITE_API_URL`, `VITE_STRIPE_PUBLISHABLE_KEY`

### Render.com (Backend)
1. Create a new Web Service pointing to `/server`
2. Start command: `npm start`
3. Add all server env variables in Render dashboard
4. Set Stripe webhook endpoint in Stripe Dashboard: `https://your-app.onrender.com/api/payments/webhook`

---

## License

MIT — Aurum 2026
