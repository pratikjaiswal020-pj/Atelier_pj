# Atelier — Luxury E-Commerce Frontend

A luxury e-commerce web application built with React and Stripe.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router v6, Stripe.js |
| Auth | Local (localStorage-based) |
| Data | Mock data (built-in product catalog) |
| Payments | Stripe (PaymentIntents API) |
| Cart | localStorage |

---

## Project Structure

```
atelier/
├── frontend/
│   └── src/
│       ├── api.js          # Mock data API layer
│       ├── context/         # AuthContext, CartContext
│       ├── components/      # Navbar, UI components
│       └── pages/           # All page components
```

---

## Setup

### Prerequisites
- Node.js 18+
- Stripe account (optional, for payments)

---

### Frontend Setup

```bash
cd frontend
npm install
```

**Start frontend**:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## Features

- ✅ User registration & login (localStorage-based)
- ✅ Product catalog with search, filter by category, sort, pagination
- ✅ Product detail page with image gallery
- ✅ Persistent shopping cart (localStorage)
- ✅ Full checkout flow with Stripe integration
- ✅ Order history and order detail pages
- ✅ Account management page
- ✅ 12 built-in products across Apparel, Accessories, and Lifestyle
- ✅ Fully self-contained — no backend required
