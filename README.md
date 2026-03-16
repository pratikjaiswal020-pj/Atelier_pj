# Atelier — Full-Stack E-Commerce

A luxury e-commerce web application built with React, Node.js/Express, MongoDB, and Stripe.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router v6, Stripe.js |
| Backend | Node.js, Express 4, JWT auth |
| Database | MongoDB + Mongoose |
| Payments | Stripe (PaymentIntents API) |
| Security | Helmet, CORS, bcryptjs, rate limiting |

---

## Project Structure

```
atelier/
├── backend/
│   ├── models/         # User, Product, Order schemas
│   ├── routes/         # auth, products, orders, payments, users
│   ├── middleware/      # JWT auth middleware
│   ├── scripts/         # Database seed script
│   └── server.js        # Express entry point
└── frontend/
    └── src/
        ├── api.js          # Axios API layer
        ├── context/         # AuthContext, CartContext
        ├── components/      # Navbar
        └── pages/           # All page components
```

---

## Setup

### Prerequisites
- Node.js 18+
- MongoDB (local: `brew install mongodb-community` or use MongoDB Atlas free tier)
- Stripe account (free at stripe.com)

---

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/atelier
JWT_SECRET=pick_any_long_random_string
STRIPE_SECRET_KEY=sk_test_xxxx        # from Stripe Dashboard → API keys
STRIPE_WEBHOOK_SECRET=whsec_xxxx      # from Stripe Dashboard → Webhooks
CLIENT_URL=http://localhost:3000
```

**Seed the database** (creates 8 products + admin user):
```bash
npm run seed
```

**Start backend**:
```bash
npm run dev      # development (nodemon)
# or
npm start        # production
```

Backend runs at: `http://localhost:5000`

---

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_xxxx    # from Stripe Dashboard → API keys
```

**Start frontend**:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

### 3. Stripe Webhooks (for local dev)

Install Stripe CLI and forward webhooks:
```bash
stripe listen --forward-to localhost:5000/api/payments/webhook
```
Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET` in your `.env`.

**Test card numbers:**
| Card | Result |
|---|---|
| `4242 4242 4242 4242` | ✅ Success |
| `4000 0000 0000 0002` | ❌ Declined |
| `4000 0025 0000 3155` | 3D Secure required |

Use any future expiry date and any 3-digit CVC.

---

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
