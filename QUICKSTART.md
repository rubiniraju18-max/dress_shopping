# Quick Start Guide

## 5-Minute Setup

### Step 1: Prerequisites
- Install **Node.js v16+**
- Create **MongoDB Atlas** account
- Create **Stripe** test account
- Create **Cloudinary** account

### Step 2: Clone & Install
```bash
cd c:\Users\acer\OneDrive\Desktop\New-project

# Backend
cd server && npm install

# Frontend
cd ../client && npm install
```

### Step 3: Environment Setup

**Server `.env`:**
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dress_ecommerce
JWT_SECRET=supersecretkey123
STRIPE_SECRET_KEY=sk_test_xxx
CLOUDINARY_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**Client `.env`:**
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_xxx
```

### Step 4: Run Applications

**Terminal 1:**
```bash
cd server && npm run dev
```

**Terminal 2:**
```bash
cd client && npm run dev
```

### Step 5: Access Application
Open `http://localhost:5173` in your browser

---

## First Steps

1. **Sign Up** - Create a user account
2. **Browse** - Explore products in Shop
3. **Add to Cart** - Try adding items
4. **Checkout** - Use test Stripe card: `4242 4242 4242 4242`
5. **Admin Panel** - Login as admin to manage products

---

## Getting MongoDB

### Option A: MongoDB Atlas (Recommended)
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Copy connection string
5. Replace `username:password` in connection string

### Option B: Local MongoDB
1. Download from [mongodb.com/try/download](https://mongodb.com/try/download)
2. Install and run
3. Use: `mongodb://localhost:27017/dress_ecommerce`

---

## Getting Stripe Keys

1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Click "Developers" → "API Keys"
3. Copy `Secret Key` and `Publishable Key` (test mode)
4. Add to `.env` files

### Test Cards
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`

---

## Getting Cloudinary Credentials

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up free account
3. Go to Dashboard
4. Copy:
   - Cloud Name
   - API Key
   - API Secret

---

## Common Issues

### Port 5000 in use?
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB connection refused?
- Check internet connection
- Verify connection string
- Whitelist your IP in MongoDB Atlas

### CORS error?
- Verify `CLIENT_URL` in server `.env`
- Should be `http://localhost:5173`

### Stripe error?
- Check API keys are correct
- Ensure using test keys
- Check Stripe dashboard for errors

---

## Next Steps

1. Read [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md) for detailed setup
2. Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
3. Explore code structure
4. Create admin user and manage products
5. Test complete checkout flow

---

## Project Features Checklist

- ✅ User Authentication
- ✅ Product Listing & Search
- ✅ Shopping Cart
- ✅ Stripe Checkout  
- ✅ Order Management
- ✅ Admin Dashboard
- ✅ Image Uploads
- ✅ Responsive Design

---

Happy coding! 🚀
