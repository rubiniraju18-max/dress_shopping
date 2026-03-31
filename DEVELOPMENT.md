# Development & Testing Guide

## Development Setup

### Code Quality Tools

### ESLint (Optional)
```bash
npm install --save-dev eslint eslint-plugin-react

npx eslint --init
```

### Prettier (Optional)
```bash
npm install --save-dev prettier

# Format code
npx prettier --write "src/**/*.{js,jsx}"
```

---

## Testing

### Frontend Unit Tests
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm run test
```

### Backend API Tests
```bash
npm install --save-dev jest supertest

# Run tests
npm run test
```

### Manual Testing Checklist

#### Authentication
- [ ] User can sign up with new email
- [ ] User cannot sign up with existing email
- [ ] User can login with correct credentials
- [ ] User cannot login with wrong password
- [ ] JWT token is generated on login
- [ ] Token persists on page reload
- [ ] User can logout
- [ ] Protected routes redirect to login

#### Products
- [ ] Products display on home page
- [ ] Products display on shop page
- [ ] Can filter by category
- [ ] Can search products
- [ ] Can view product details
- [ ] Product image gallery works
- [ ] Stock quantity displays correctly

#### Cart
- [ ] Can add product to cart
- [ ] Cart count updates
- [ ] Can remove item from cart
- [ ] Can update quantity
- [ ] Cart persists on refresh
- [ ] Total price calculates correctly
- [ ] Can clear cart

#### Checkout
- [ ] Order summary displays
- [ ] Stripe form appears
- [ ] Can enter test card (4242...)
- [ ] Payment processes successfully
- [ ] Order is created after payment
- [ ] Cart clears after payment
- [ ] Redirected to orders page

#### Admin
- [ ] Admin can access dashboard
- [ ] Non-admin cannot access admin
- [ ] Can create product
- [ ] Can update product
- [ ] Can delete product
- [ ] Can view all orders
- [ ] Can update order status

---

## Debugging Tips

### Frontend Debugging

#### React DevTools
1. Install React DevTools browser extension
2. Open DevTools (F12)
3. Check Components tab
4. Inspect component state

#### Redux DevTools
1. Install Redux DevTools extension
2. Inspect state changes
3. Time-travel debug

#### Browser Console
```javascript
// Check Redux state
store.getState()

// Check API response
fetch('/api/products').then(r => r.json()).then(console.log)

// Monitor network
// Open Network tab in DevTools
```

### Backend Debugging

#### Console Logging
```javascript
console.log('User:', req.user);
console.log('Request body:', req.body);
console.log('Error:', error.message);
```

#### Postman Collection
Create Postman collection for testing:
1. Import endpoints
2. Set authorization headers
3. Test each endpoint

#### MongoDB Debugging
```bash
# Connect to MongoDB
mongosh "mongodb+srv://url"

# View databases
show databases

# Use database
use dress_ecommerce

# View collections
show collections

# Query data
db.users.find()
db.products.find()
db.orders.find()
```

---

## Common Errors & Solutions

### MongoDB

**Error:** `MongoAuthError: authentication failed`
**Solution:**
- Check username/password
- Verify IP whitelist
- Check connection string format

**Error:** `ECONNREFUSED: Connection refused`
**Solution:**
- Start MongoDB service
- Check MongoDB is running
- Verify port 27017

### Express

**Error:** `Cannot find module`
**Solution:**
- Verify file path
- Check import/export syntax
- Reinstall node_modules

**Error:** `CORS error`
**Solution:**
- Check CLIENT_URL in .env
- Verify CORS middleware
- Check request headers

### React

**Error:** `Cannot read property 'map' of undefined`
**Solution:**
- Check data is loaded
- Verify API response
- Add loading state

**Error:** `Redux action not firing`
**Solution:**
- Check dispatch syntax
- Verify reducer logic
- Check import statement

### Stripe

**Error:** `Invalid API key`
**Solution:**
- Verify correct key format
- Check test vs live keys
- Regenerate keys if needed

### Cloudinary

**Error:** `Authentication failed`
**Solution:**
- Verify credentials
- Check API secret
- Regenerate credentials if needed

---

## Performance Testing

### Frontend Performance
```javascript
// Measure component render time
console.time('ComponentRender');
// ... component code
console.timeEnd('ComponentRender');

// Check network requests
// Open DevTools → Network tab
// Sort by size and time
```

### Backend Performance
```javascript
// Log request duration
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.path} - ${Date.now() - start}ms`);
  });
  next();
});
```

### Database Performance
```javascript
// Add indexes for better query performance
productSchema.index({ name: 'text', category: 1 });
orderSchema.index({ user: 1, createdAt: -1 });
```

---

## Optimization Checklist

### Frontend
- [ ] Remove unused dependencies
- [ ] Code splitting implemented
- [ ] Images optimized
- [ ] Lazy loading implemented
- [ ] Redux DevTools removed in production
- [ ] Console logs removed
- [ ] Build size < 500KB

### Backend
- [ ] Database indexes created
- [ ] API response compression enabled
- [ ] Unnecessary logs removed
- [ ] Error messages sanitized
- [ ] Input validation implemented
- [ ] Rate limiting configured

---

## Deployment Checklist

### Before Deployment
- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables set
- [ ] Database backups created
- [ ] SSL certificate obtained
- [ ] CORS configured correctly

### Post-Deployment
- [ ] Health check endpoint working
- [ ] API responding
- [ ] Frontend loading
- [ ] Payments processing
- [ ] Database connected
- [ ] Monitoring set up

---

## Monitoring & Logging

### Error Tracking (Sentry)
```bash
npm install @sentry/react @sentry/tracing
```

### Logging Service (Winston)
```bash
npm install winston
```

### Performance Monitoring
```bash
npm install web-vitals
```

---

## Documentation Standards

### Code Comments
```javascript
// ❌ Bad
const x = y + 1;

// ✅ Good
// Calculate total price including tax
const totalWithTax = basePrice + taxAmount;
```

### Function Documentation
```javascript
/**
 * Fetch products with filters
 * @param {string} category - Product category
 * @param {string} search - Search term
 * @param {number} page - Page number
 * @returns {Promise<{products: Array, pagination: Object}>}
 */
export const getProducts = (category, search, page) => {
  // Implementation
};
```

---

## Git Workflow

### Branching Strategy
```bash
# Feature branch
git checkout -b feature/product-filters

# Bug fix branch
git checkout -b fix/cart-total-calculation

# Develop branch
git checkout -b develop

# Stage changes
git add .

# Commit with message
git commit -m "feat: add product filters"

# Push branch
git push origin feature/product-filters

# Create pull request on GitHub
```

### Commit Message Format
```
feat: add payment integration
fix: resolve cart calculation bug
docs: update API documentation
style: format code with prettier
refactor: reorganize file structure
test: add unit tests for cart
```

---

## Continuous Integration (Optional)

### GitHub Actions Example
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run lint
      - run: npm run test
```

---

This guide covers all aspects of development, testing, and deployment for the application.
