# Atelier — Full-Stack E-Commerce

A luxury e-commerce web application built with React, Supabase, and Stripe.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router v6, Stripe.js |
| Backend | Supabase (Authentication, Database, Edge Functions) |
| Database | PostgreSQL (via Supabase) |
| Payments | Stripe (PaymentIntents API) |
| Security | Row Level Security (RLS), Stripe Webhooks |

---

## Project Structure

```
atelier/
├── frontend/
│   └── src/
│       ├── api.js          # Supabase API layer
│       ├── context/         # AuthContext, CartContext
│       ├── components/      # Navbar, UI components
│       └── pages/           # All page components
├── supabase/
│   ├── schema.sql       # Database schema
│   └── policies.sql     # RLS policies
└── seed_supabase.js    # Supabase seeding script
```

---

## Setup

### Prerequisites
- Node.js 18+
- Supabase account (free at supabase.com)
- Stripe account (free at stripe.com)

---

### 1. Supabase Setup

1. Create a new project on [Supabase](https://supabase.com).
2. Run the SQL scripts in `supabase/schema.sql` and `supabase/policies.sql` in the Supabase SQL Editor.
3. Seed the database:
   ```bash
   node seed_supabase.js
   ```

---

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_xxxx
```

**Start frontend**:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

## API Reference

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/update-password` | Change password |

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | List products (filter, search, paginate) |
| GET | `/api/products/featured` | Featured products |
| GET | `/api/products/:id` | Single product |
| POST | `/api/products` | Create (admin) |
| PUT | `/api/products/:id` | Update (admin) |
| DELETE | `/api/products/:id` | Soft delete (admin) |
| POST | `/api/products/:id/reviews` | Add review |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Create order |
| GET | `/api/orders/my` | My orders |
| GET | `/api/orders/:id` | Order details |
| GET | `/api/orders` | All orders (admin) |
| PUT | `/api/orders/:id/status` | Update status (admin) |

### Payments
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/payments/create-payment-intent` | Create Stripe PaymentIntent |
| POST | `/api/payments/webhook` | Stripe webhook handler |

---

## Admin Access

After seeding, an admin account is created:
- **Email:** `admin@atelier.com`
- **Password:** `admin123`

---

## Deployment

### Backend (Railway / Render)
1. Push to GitHub
2. Connect repo to Railway or Render
3. Set all environment variables from `.env`
4. Set `MONGODB_URI` to a MongoDB Atlas connection string
5. Set `CLIENT_URL` to your frontend domain

### Frontend (Vercel / Netlify)
1. Push frontend folder to GitHub
2. Connect to Vercel/Netlify
3. Set `REACT_APP_API_URL` to your backend URL
4. Set `REACT_APP_STRIPE_PUBLIC_KEY` to your Stripe publishable key
5. Add `_redirects` file for Netlify: `/* /index.html 200`

---

## Features

- ✅ User registration & login (JWT)
- ✅ Product catalog with search, filter by category, sort, pagination
- ✅ Product detail page with image gallery and reviews
- ✅ Persistent shopping cart (localStorage)
- ✅ Full checkout flow with Stripe PaymentIntents
- ✅ Order creation with server-side price verification
- ✅ Automatic stock deduction on payment via webhook
- ✅ Order history and order detail pages
- ✅ Account management page
- ✅ Admin-only product CRUD and order status management
- ✅ Rate limiting, helmet security headers, input validation
