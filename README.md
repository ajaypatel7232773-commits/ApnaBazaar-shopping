# Samay Merch — E-Commerce Store

Samay Raina ke official merch store jaisa full-stack e-commerce web app. React + Ant Design se bana UI, Node.js + Express + MongoDB se powered backend.

## Features

- **Product Catalog** — products ka grid, category filter (T-Shirts / Hoodies / Accessories), price sorting
- **Search** — debounced search (har keystroke pe API hit nahi hoti)
- **Cart** — add to cart, quantity +/−, remove, total calculation
- **Checkout** — address form + payment method (COD / UPI / Card), order place hone pe cart clear + success screen
- **Profile Page** — user info edit (localStorage persist), real order history, settings
- **Fully Responsive** — mobile pe hamburger menu, full-screen cart drawer

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Ant Design 5, React Router 6, Axios |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |

## Project Structure

```
Ajay-merch/
├── frontend/
│   ├── src/
│   │   ├── api.js                  # Axios instance + API functions
│   │   ├── App.jsx                 # Routes, cart state, product fetch
│   │   ├── main.jsx
│   │   ├── components/
│   │   │   ├── HeaderNav.jsx       # Sticky header, search, cart, mobile drawer
│   │   │   ├── Hero.jsx
│   │   │   ├── ProductGrid.jsx     # Grid + filter + sort + debounce
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartDrawer.jsx      # Cart with qty controls
│   │   │   ├── CheckoutModal.jsx   # Order form + success
│   │   │   └── FooterSec.jsx
│   │   ├── hooks/
│   │   │   └── useCart.js          # Cart logic (add/remove/qty/total)
│   │   ├── pages/
│   │   │   └── ProfilePage.jsx     # Profile, Orders, Settings tabs
│   │   └── data/
└── backend/
    ├── server.js
    ├── config/db.js
    ├── models/
    │   ├── Product.js
    │   └── Order.js
    ├── routes/
    │   ├── products.js
    │   └── orders.js
    ├── seed.js
    └── .env
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local `mongod` ya MongoDB Atlas URI)

### 1. Backend setup

```bash
cd backend
npm install
```

`backend/.env` file banao:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/samay_merch
```

Sample products seed karo aur server start karo:

```bash
npm run seed     # ek baar — sample products DB me
npm run dev      # server: http://localhost:5000
```

### 2. Frontend setup

```bash
cd frontend
npm install
npm run dev      # app: http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Saare products (query: `?category=&search=`) |
| GET | `/api/products/:id` | Single product |
| POST | `/api/products` | Naya product (admin) |
| DELETE | `/api/products/:id` | Product delete |
| POST | `/api/orders` | Order create (checkout) |
| GET | `/api/orders` | Saare orders |
| GET | `/api/orders/:orderId` | Single order track |

## Environment Variables

**Backend `.env`:**

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB connection string |

## Notes

- Order place hote waqt **DB se price aur stock verify** hote hain (client data pe bharosa nahi)
- Search debounce (~400ms) ke saath — typing ke beech API hit nahi hoti
- Cart state currently React state me hai (refresh pe clear) — persistent cart ke liye localStorage/Context use karo
- Real payment gateway (Razorpay/Stripe) integrate karna ho to `POST /api/orders` ke baad payment flow add karo

## License

Personal/educational project. Samay Raina name/images ka commercial use nahi.