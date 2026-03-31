# Dress E-commerce Application

A complete **full-stack e-commerce application** for shopping dresses online with modern technologies and production-ready code.

## 🌟 Features

### User Features
- 👤 User authentication (Sign up, Login, Logout)
- 🔐 JWT-based security with protected routes
- 👗 Browse dresses with filtering and search
- 🛒 Shopping cart management
- 💳 Secure Stripe payment integration
- 📦 Order tracking and history
- 👥 User profile management
- 🎨 Responsive design (mobile & desktop)

### Admin Features
- 📊 Admin dashboard
- ➕ Create, Read, Update, Delete products
- 📷 Image uploads to Cloudinary
- 📋 View and manage all orders
- 🔄 Update order status
- 📈 Product management interface

### Technical Features
- ✅ Redux Toolkit state management
- ✅ Modern React components
- ✅ Express.js REST API
- ✅ MongoDB with Mongoose ODM
- ✅ Tailwind CSS styling
- ✅ Cloudinary image storage
- ✅ Toast notifications
- ✅ Loading states
- ✅ Input validation & error handling
- ✅ Production-ready code structure

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite, Redux Toolkit, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose ODM |
| **Authentication** | JWT, bcryptjs |
| **Payment** | Stripe |
| **Image Storage** | Cloudinary |
| **State Management** | Redux Toolkit |
| **UI/UX** | Tailwind CSS, React Icons, React Hot Toast |

---

## 📁 Project Structure

```
New-project/
├── server/                    # Backend application
│   ├── config/               # Configuration files
│   ├── models/               # Mongoose schemas
│   ├── controllers/          # Route handlers
│   ├── routes/               # API routes
│   ├── middleware/           # Custom middleware
│   ├── utils/                # Helper functions
│   ├── index.js              # Server entry point
│   └── package.json
│
└── client/                    # Frontend application
    ├── src/
    │   ├── api/              # API integration
    │   ├── components/       # Reusable components
    │   ├── pages/            # Page components
    │   ├── store/            # Redux store
    │   ├── utils/            # Utility functions
    │   ├── App.jsx           # Root component
    │   └── main.jsx          # Entry point
    ├── index.html
    └── package.json
```

---

## 🔧 Installation

### Prerequisites
- Node.js v16+
- MongoDB account (MongoDB Atlas or local)
- Stripe account
- Cloudinary account

### Backend Setup

```bash
cd server
npm install

# Create .env file with required variables
# (See SETUP_INSTRUCTIONS.md for details)

npm run dev
```

### Frontend Setup

```bash
cd client
npm install

# Create .env file with required variables

npm run dev
```

---

## 📖 Documentation

- **[SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)** - Detailed setup guide
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference

---

## 🔑 Environment Variables

### Server `.env`
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Client `.env`
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=your_stripe_publishable_key
```

---

## 💳 Test Stripe Cards

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`

---

## 🎯 API Endpoints

### Auth
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - List all
- `GET /api/products/:id` - Get single
- `POST /api/products` - Create (admin)
- `PUT /api/products/:id` - Update (admin)
- `DELETE /api/products/:id` - Delete (admin)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add item
- `POST /api/cart/remove` - Remove item
- `PUT /api/cart/update` - Update item
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `GET /api/orders` - Get all (admin)
- `PUT /api/orders/:id/status` - Update status (admin)

### Payment
- `POST /api/payment/create-intent` - Create payment
- `POST /api/payment/confirm` - Confirm payment

---

## 🚀 Running the Application

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 📝 Features Breakdown

### Authentication System
- Secure password hashing with bcrypt
- JWT token generation and validation
- Protected API routes
- User role management (user/admin)

### Product Management
- Full CRUD operations
- Category filtering (Men/Women/Kids)
- Search functionality
- Image uploads to Cloudinary
- Stock management
- Price filtering

### Shopping Cart
- Add/remove items
- Quantity management
- Local storage persistence
- Real-time total calculation
- Size selection

### Payment Processing
- Stripe integration
- Secure checkout
- Order confirmation
- Payment status tracking

### Order Management
- Order history
- Order details view
- Status tracking
- Shipping information

### Admin Dashboard
- Product management interface
- Order management
- Status updates
- Analytics-ready

---

## 🔒 Security Features

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Protected API routes
- ✅ CORS enabled
- ✅ Input validation
- ✅ Error handling middleware
- ✅ Environment variables for sensitive data
- ✅ Secure payment processing

---

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS utility classes
- Flexible grid layouts
- Touch-friendly buttons
- Optimized images

---

## 🛠️ Development Scripts

### Backend
```bash
npm run dev    # Start development server with nodemon
npm start      # Start production server
```

### Frontend
```bash
npm run dev    # Start Vite dev server
npm run build  # Build for production
npm run preview # Preview production build
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open pull request

---

## 📄 License

MIT License - feel free to use this project for educational and commercial purposes.

---

## 🆘 Troubleshooting

### CORS Error
- Update `CLIENT_URL` in server `.env`
- Ensure frontend URL matches

### MongoDB Connection Failed
- Verify connection string in `.env`
- Check IP whitelist in MongoDB Atlas

### Stripe Error
- Verify API keys are correct
- Use test keys for development

### Port Already in Use
- Change PORT in `.env` or kill existing process

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Guide](https://mongoosejs.com)
- [Stripe Documentation](https://stripe.com/docs)
- [Cloudinary Docs](https://cloudinary.com/documentation)

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check console for error messages
4. Verify environment variables

---

**Happy Coding! 🚀**

Built with ❤️ for modern e-commerce applications.
