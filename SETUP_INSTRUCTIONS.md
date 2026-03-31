# Dress E-commerce Application - Setup Guide

## Project Overview

This is a **full-stack dress e-commerce application** built with:
- **Frontend**: React with Vite, Redux Toolkit, Tailwind CSS
- **Backend**: Node.js + Express, MongoDB Mongoose
- **Authentication**: JWT-based with bcrypt password hashing
- **Payment**: Stripe integration
- **Image Upload**: Cloudinary

---

## Prerequisites

Before you start, ensure you have installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or cloud MongoDB Atlas)
- **Git**

---

## Installation & Setup

### 1. Clone or Download the Project

```bash
cd c:\Users\acer\OneDrive\Desktop\New-project
```

### 2. Backend Setup

#### Install Dependencies

```bash
cd server
npm install
```

#### Create `.env` File

Create a `.env` file in the `server` directory with the following variables:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dress_ecommerce?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Cloudinary
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

#### Configure MongoDB

**Option 1: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string and replace `username:password` in `.env`

**Option 2: Local MongoDB**
```env
MONGODB_URI=mongodb://localhost:27017/dress_ecommerce
```

#### Configure Stripe

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your **Secret Key** and **Publishable Key** (test keys)
3. Add them to `.env`

#### Configure Cloudinary

1. Sign up at [Cloudinary](https://cloudinary.com)
2. Get your **Cloud Name**, **API Key**, and **API Secret**
3. Add them to `.env`

#### Start Backend Server

```bash
npm run dev
```

The server will run on `http://localhost:5000`

---

### 3. Frontend Setup

#### Install Dependencies

```bash
cd ../client
npm install
```

#### Create `.env` File

Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_publishable_key
```

#### Start Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

---

## Project Structure

```
New-project/
├── server/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Product.js           # Product schema
│   │   ├── Order.js             # Order schema
│   │   └── Cart.js              # Cart schema
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── productController.js # Product CRUD
│   │   ├── orderController.js   # Order logic
│   │   ├── cartController.js    # Cart logic
│   │   └── paymentController.js # Payment logic
│   ├── routes/
│   │   ├── auth.js              # Auth endpoints
│   │   ├── products.js          # Product endpoints
│   │   ├── orders.js            # Order endpoints
│   │   ├── cart.js              # Cart endpoints
│   │   └── payment.js           # Payment endpoints
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication
│   │   └── errorHandler.js      # Error handling
│   ├── utils/
│   │   ├── jwt.js               # JWT utilities
│   │   ├── validators.js        # Input validation
│   │   └── cloudinary.js        # Cloudinary service
│   ├── uploads/                 # Local file uploads
│   ├── index.js                 # Entry point
│   ├── package.json
│   ├── .env.example
│   └── .env                     # (Create this)
│
└── client/
    ├── src/
    │   ├── api/
    │   │   ├── axios.js         # Axios instance
    │   │   ├── auth.js          # Auth API calls
    │   │   ├── products.js      # Product API calls
    │   │   ├── orders.js        # Order API calls
    │   │   ├── cart.js          # Cart API calls
    │   │   └── payment.js       # Payment API calls
    │   ├── components/
    │   │   ├── Navigation.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── ProductFilters.jsx
    │   │   ├── CartItem.jsx
    │   │   ├── OrderSummary.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── Loader.jsx
    │   │   └── Toast.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Shop.jsx
    │   │   ├── ProductDetail.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── Orders.jsx
    │   │   ├── AuthPage.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── store/
    │   │   ├── store.js         # Redux store
    │   │   ├── authSlice.js     # Auth state
    │   │   ├── cartSlice.js     # Cart state
    │   │   └── productSlice.js  # Product state
    │   ├── utils/
    │   │   ├── ProtectedRoutes.jsx
    │   │   └── helpers.js
    │   ├── App.jsx              # Main app component
    │   ├── main.jsx             # Entry point
    │   └── index.css            # Tailwind styles
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env.example
    └── .env                     # (Create this)
```

---

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `POST /api/products/upload` - Upload product image (admin only)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `GET /api/orders` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Payment
- `POST /api/payment/create-intent` - Create Stripe payment intent
- `POST /api/payment/confirm` - Confirm payment
- `POST /api/payment/webhook` - Stripe webhook

---

## Features Implemented

✅ User Authentication (Signup, Login, Logout)
✅ JWT-based Protected Routes
✅ Product Listing & Filtering
✅ Product Details Page
✅ Shopping Cart
✅ Stripe Payment Integration
✅ Order Management
✅ Admin Dashboard
✅ Responsive Design (Tailwind CSS)
✅ State Management (Redux Toolkit)
✅ Image Upload (Cloudinary)
✅ Toast Notifications
✅ Loading Spinners
✅ Input Validation
✅ Error Handling

---

## Environment Variables Checklist

### Server (.env)
- ✅ MongoDB Connection String
- ✅ JWT Secret
- ✅ Stripe Keys
- ✅ Cloudinary Credentials
- ✅ Port & Node Environment

### Client (.env)
- ✅ API URL
- ✅ Stripe Public Key

---

## Running the Application

### Terminal 1 - Backend
```bash
cd server
npm run dev
```

### Terminal 2 - Frontend
```bash
cd client
npm run dev
```

Then open your browser and go to: **http://localhost:5173**

---

## Testing with Test Data

### Admin User
- Email: `admin@example.com`
- Password: Set in your `.env` file

### Stripe Test Cards
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- Expiry: Any future date
- CVC: Any 3 digits

---

## Production Deployment

### Backend (Heroku/Railway/Render)
1. Create `.env` file with production variables
2. Set `NODE_ENV=production`
3. Update `CLIENT_URL` to your frontend domain
4. Deploy

### Frontend (Vercel/Netlify)
1. Update environment variables
2. Set `VITE_API_URL` to your backend URL
3. Deploy with `npm run build`

---

## Troubleshooting

### MongoDB Connection Error
- Verify `MONGODB_URI` is correct
- Check MongoDB Atlas firewall settings
- Ensure IP is whitelisted

### Stripe Error
- Verify API keys are correct
- Check Stripe dashboard for errors
- Ensure webhook is configured

### CORS Error
- Check `CLIENT_URL` in server .env
- Verify CORS settings in Express

### Port Already in Use
```bash
# Find and kill process on port 5000
netstat -ano | findstr :5000  # Windows
lsof -i :5000  # Mac/Linux
```

---

## Support & Documentation

- [React Docs](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Express.js](https://expressjs.com)
- [Mongoose](https://mongoosejs.com)
- [Stripe Docs](https://stripe.com/docs)
- [Cloudinary Docs](https://cloudinary.com/documentation)

---

Happy Coding! 🚀
