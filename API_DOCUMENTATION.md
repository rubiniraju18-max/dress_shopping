# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the `Authorization` header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### 1. Sign Up
```
POST /auth/signup
```
**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
**Response:**
```json
{
  "message": "Account created successfully",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 2. Login
```
POST /auth/login
```
**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:** Same as Sign Up

### 3. Get Profile
```
GET /auth/profile
```
**Headers:** Authorization required
**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "address": "123 Main St",
  "city": "New York",
  "country": "USA",
  "zipCode": "10001",
  "role": "user"
}
```

### 4. Update Profile
```
PUT /auth/profile
```
**Headers:** Authorization required
**Body:**
```json
{
  "name": "Jane Doe",
  "phone": "0987654321",
  "address": "456 Oak Ave",
  "city": "Los Angeles",
  "country": "USA",
  "zipCode": "90001"
}
```

---

## Product Endpoints

### 1. Get All Products
```
GET /products?category=Women&search=dress&page=1&limit=12
```
**Query Parameters:**
- `category` (optional): Women, Men, or Kids
- `search` (optional): Search by name or description
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 12)

**Response:**
```json
{
  "products": [
    {
      "_id": "product_id",
      "name": "Summer Dress",
      "description": "Beautiful summer dress",
      "category": "Women",
      "price": 49.99,
      "sizes": ["S", "M", "L", "XL"],
      "stock": 50,
      "images": [
        {
          "url": "cloudinary_url",
          "publicId": "public_id"
        }
      ],
      "featured": true,
      "createdAt": "2023-10-01T00:00:00Z"
    }
  ],
  "pagination": {
    "total": 100,
    "pages": 9,
    "currentPage": 1
  }
}
```

### 2. Get Product by ID
```
GET /products/:id
```
**Response:** Single product object (same as above)

### 3. Create Product (Admin)
```
POST /products
```
**Headers:** Authorization required, Admin role required
**Body:**
```json
{
  "name": "Evening Gown",
  "description": "Elegant evening gown",
  "category": "Women",
  "price": 299.99,
  "sizes": ["XS", "S", "M", "L", "XL"],
  "stock": 25,
  "images": [
    {
      "url": "cloudinary_url",
      "publicId": "public_id"
    }
  ]
}
```

### 4. Update Product (Admin)
```
PUT /products/:id
```
**Headers:** Authorization required, Admin role required
**Body:** Same as Create Product

### 5. Delete Product (Admin)
```
DELETE /products/:id
```
**Headers:** Authorization required, Admin role required

### 6. Upload Product Image (Admin)
```
POST /products/upload
```
**Headers:** Authorization required, Admin role required
**Body:** FormData with key `image`
**Response:**
```json
{
  "message": "Image uploaded successfully",
  "image": {
    "url": "cloudinary_url",
    "publicId": "public_id"
  }
}
```

---

## Cart Endpoints

### 1. Get Cart
```
GET /cart
```
**Headers:** Authorization required
**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [
    {
      "_id": "item_id",
      "product": { ...product details },
      "quantity": 2,
      "size": "M",
      "price": 49.99
    }
  ],
  "totalPrice": 99.98
}
```

### 2. Add to Cart
```
POST /cart/add
```
**Headers:** Authorization required
**Body:**
```json
{
  "productId": "product_id",
  "quantity": 2,
  "size": "M",
  "price": 49.99
}
```

### 3. Remove from Cart
```
POST /cart/remove
```
**Headers:** Authorization required
**Body:**
```json
{
  "productId": "product_id",
  "size": "M"
}
```

### 4. Update Cart Item
```
PUT /cart/update
```
**Headers:** Authorization required
**Body:**
```json
{
  "productId": "product_id",
  "quantity": 3,
  "size": "M"
}
```

### 5. Clear Cart
```
DELETE /cart/clear
```
**Headers:** Authorization required

---

## Order Endpoints

### 1. Create Order
```
POST /orders
```
**Headers:** Authorization required
**Body:**
```json
{
  "items": [
    {
      "product": "product_id",
      "quantity": 2,
      "size": "M",
      "price": 49.99
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "country": "USA",
    "zipCode": "10001"
  },
  "totalAmount": 99.98
}
```

### 2. Get User Orders
```
GET /orders/user/orders
```
**Headers:** Authorization required

### 3. Get Order by ID
```
GET /orders/:id
```
**Headers:** Authorization required

### 4. Get All Orders (Admin)
```
GET /orders?status=pending&page=1&limit=10
```
**Headers:** Authorization required, Admin role required
**Query Parameters:**
- `status` (optional): pending, processing, shipped, delivered, cancelled
- `page` (optional): Page number
- `limit` (optional): Items per page

### 5. Update Order Status (Admin)
```
PUT /orders/:id/status
```
**Headers:** Authorization required, Admin role required
**Body:**
```json
{
  "orderStatus": "shipped"
}
```

---

## Payment Endpoints

### 1. Create Payment Intent
```
POST /payment/create-intent
```
**Headers:** Authorization required
**Body:**
```json
{
  "items": [...cart items],
  "totalAmount": 99.98,
  "orderId": "order_id"
}
```
**Response:**
```json
{
  "clientSecret": "stripe_client_secret",
  "paymentIntentId": "pi_xxxxx"
}
```

### 2. Confirm Payment
```
POST /payment/confirm
```
**Headers:** Authorization required
**Body:**
```json
{
  "paymentIntentId": "pi_xxxxx",
  "orderId": "order_id"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid input or missing fields"
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided" or "Invalid token"
}
```

### 403 Forbidden
```json
{
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "message": "Internal server error"
}
```

---

## Rate Limiting
Currently no rate limiting is implemented. Add `express-rate-limit` for production.

## CORS
CORS is enabled for `http://localhost:5173` (frontend URL). Update in production.

---

End of API Documentation
