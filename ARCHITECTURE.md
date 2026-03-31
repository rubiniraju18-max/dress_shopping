# Architecture & Code Structure

## Project Architecture

```
┌─────────────────────────────────────────┐
│         Client (React + Vite)           │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   Pages (Home, Shop, etc)       │   │
│  └─────────────────────────────────┘   │
│           ↓                             │
│  ┌─────────────────────────────────┐   │
│  │   Redux Store                   │   │
│  │   (Auth, Cart, Products)        │   │
│  └─────────────────────────────────┘   │
│           ↓                             │
│  ┌─────────────────────────────────┐   │
│  │   API Layer (Axios)             │   │
│  │   (auth, products, orders, etc) │   │
│  └─────────────────────────────────┘   │
└──────────────────┬──────────────────────┘
                   │ HTTP/REST
                   ↓
┌─────────────────────────────────────────┐
│      Backend (Node.js + Express)        │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   API Routes                    │   │
│  │   (/auth, /products, etc)       │   │
│  └─────────────────────────────────┘   │
│           ↓                             │
│  ┌─────────────────────────────────┐   │
│  │   Middleware                    │   │
│  │   (Auth, Error Handling)        │   │
│  └─────────────────────────────────┘   │
│           ↓                             │
│  ┌─────────────────────────────────┐   │
│  │   Controllers                   │   │
│  │   (Business Logic)              │   │
│  └─────────────────────────────────┘   │
│           ↓                             │
│  ┌─────────────────────────────────┐   │
│  │   Models (Mongoose)             │   │
│  │   (User, Product, Order, Cart)  │   │
│  └─────────────────────────────────┘   │
└──────────────────┬──────────────────────┘
                   │ Mongoose
                   ↓
        ┌──────────────────────┐
        │   MongoDB Database   │
        │  (Collections)       │
        └──────────────────────┘
```

---

## Data Flow

### 1. User Registration
```
User Input (Form)
      ↓
AuthPage Component
      ↓
signUp() API call
      ↓
Backend: POST /auth/signup
      ↓
authController: validation + password hashing
      ↓
User Model: save to MongoDB
      ↓
Generate JWT token
      ↓
Redux: setUser() action
      ↓
Redirect to home
```

### 2. Shopping Flow
```
Browse Products
      ↓
Shop Page: fetch from /api/products
      ↓
Redux: setProducts()
      ↓
Display ProductCards
      ↓
Add to Cart
      ↓
Redux: addToCart()
      ↓
Save to localStorage
      ↓
Checkout
      ↓
Create Order: POST /api/orders
      ↓
Create Payment Intent: POST /api/payment/create-intent
      ↓
Stripe Checkout
      ↓
Confirm Payment: POST /api/payment/confirm
      ↓
Order Success
```

### 3. Admin Product Management
```
Admin Panel
      ↓
Create Product Form
      ↓
Upload Images to Cloudinary
      ↓
POST /api/products (with image URLs)
      ↓
productController: validation
      ↓
Product Model: save to MongoDB
      ↓
Refresh product list
      ↓
Display in Shop
```

---

## Key Components

### Frontend Components

#### Pages
- **Home.jsx** - Landing page with featured products
- **Shop.jsx** - Product listing with filters
- **ProductDetail.jsx** - Single product details
- **Cart.jsx** - Shopping cart management
- **Checkout.jsx** - Stripe payment integration
- **Orders.jsx** - Order history
- **AuthPage.jsx** - Login/Signup
- **AdminDashboard.jsx** - Admin interface

#### Components
- **Navigation.jsx** - Header navigation
- **ProductCard.jsx** - Product display card
- **ProductFilters.jsx** - Filter sidebar
- **CartItem.jsx** - Cart item component
- **OrderSummary.jsx** - Order summary form
- **Pagination.jsx** - Page navigation
- **Loader.jsx** - Loading spinners
- **Toast.jsx** - Notifications

### Backend Controllers

- **authController.js** - Authentication logic
- **productController.js** - Product CRUD
- **cartController.js** - Cart operations
- **orderController.js** - Order management
- **paymentController.js** - Payment processing

---

## Redux Store Structure

```javascript
store {
  auth: {
    user: { id, name, email, role },
    token: "jwt_token",
    isLoading: boolean,
    error: null
  },
  cart: {
    items: [
      {
        product: "id",
        name: "Product Name",
        price: 49.99,
        quantity: 2,
        size: "M",
        image: "url"
      }
    ],
    totalPrice: 99.98
  },
  products: {
    products: [...],
    filteredProducts: [...],
    selectedProduct: {...},
    isLoading: boolean,
    filters: {
      category: "",
      search: "",
      priceRange: [0, 500]
    },
    pagination: {
      currentPage: 1,
      totalPages: 1
    }
  }
}
```

---

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "user" | "admin",
  phone: String,
  address: String,
  city: String,
  country: String,
  zipCode: String,
  profileImage: String,
  createdAt: Date
}
```

### Product
```javascript
{
  name: String,
  description: String,
  category: "Men" | "Women" | "Kids",
  price: Number,
  sizes: [String],
  stock: Number,
  images: [
    { url: String, publicId: String }
  ],
  rating: Number (0-5),
  numReviews: Number,
  featured: Boolean,
  createdBy: ObjectId (User),
  createdAt: Date
}
```

### Order
```javascript
{
  user: ObjectId (User),
  items: [
    {
      product: ObjectId (Product),
      quantity: Number,
      size: String,
      price: Number
    }
  ],
  totalAmount: Number,
  shippingAddress: {
    street: String,
    city: String,
    country: String,
    zipCode: String
  },
  paymentMethod: "stripe" | "card",
  paymentStatus: "pending" | "completed" | "failed",
  transactionId: String,
  orderStatus: "pending" | "processing" | "shipped" | "delivered" | "cancelled",
  trackingNumber: String,
  createdAt: Date
}
```

### Cart
```javascript
{
  user: ObjectId (User) (unique),
  items: [
    {
      product: ObjectId (Product),
      quantity: Number,
      size: String,
      price: Number
    }
  ],
  totalPrice: Number,
  createdAt: Date
}
```

---

## API Request/Response Flow

### Authenticated Request Example
```javascript
// Frontend
const response = await api.get('/products', {
  headers: {
    Authorization: `Bearer ${token}`
  }
});

// Backend Middleware
app.use((req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded; // { userId, role }
  next();
});
```

---

## Error Handling Flow

```javascript
// Route Handler
app.post('/products', protect, adminOnly, createProduct);

// Middleware chain:
1. protect → Check JWT token
2. adminOnly → Check user role
3. createProduct → Handle request

// Error at any step:
throw new Error() → errorHandler middleware → Response
```

---

## Security Layers

1. **Frontend**
   - Protected routes component
   - Token storage in localStorage
   - CORS configuration

2. **Backend**
   - JWT validation middleware
   - Role-based access control
   - Password hashing (bcrypt)
   - Input validation
   - Error handling

3. **Database**
   - MongoDB permissions
   - Connection encryption
   - Data validation

4. **Third-party**
   - Stripe tokenization
   - Cloudinary signed URLs

---

## Scalability Considerations

### Current Implementation
- Monolithic structure (suitable for MVP)
- Single database (MongoDB)
- Single authentication method (JWT)

### Future Improvements
- Microservices architecture
- Caching layer (Redis)
- Message queue (RabbitMQ)
- CDN for images
- Database replication
- Load balancing
- API rate limiting
- Advanced analytics

---

## Performance Optimizations

### Implemented
- Code splitting (Vite)
- Image optimization (Cloudinary)
- State management (Redux)
- Pagination
- Local caching (localStorage)

### Recommended
- Server-side caching
- Database indexing
- Content compression
- Lazy loading
- Image lazy loading
- API response caching

---

This architecture follows industry best practices and is ready for production deployment with proper configuration and monitoring.
