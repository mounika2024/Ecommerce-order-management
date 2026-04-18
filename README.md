# 🛒 E-Commerce Order Management System

A complete, production-ready REST API and React frontend for managing e-commerce orders with JWT authentication, API tokens, and comprehensive order management features.

## ✨ Features

### Authentication & Authorization
- ✅ User registration and login
- ✅ JWT token-based authentication (7-day expiration)
- ✅ Permanent API tokens for server-to-server communication
- ✅ Token regeneration and management
- ✅ Role-based access control (Customer/Admin)

### Order Management
- ✅ Create orders with multiple items
- ✅ Real-time order status tracking
- ✅ Order pagination and filtering
- ✅ Payment method selection (5+ options)
- ✅ Shipping address management
- ✅ Order cancellation (with restrictions)
- ✅ Admin order management

### Payment & Pricing
- ✅ Tax calculation
- ✅ Discount management
- ✅ Multiple payment methods
- ✅ Payment status tracking (pending/completed/failed/refunded)

### Frontend Features
- ✅ Responsive React UI
- ✅ Modern, clean design
- ✅ Real-time form validation
- ✅ Secure token storage
- ✅ Protected routes
- ✅ Error handling and user feedback

### API Features
- ✅ RESTful architecture
- ✅ Comprehensive error handling
- ✅ Request validation
- ✅ CORS enabled
- ✅ Detailed API documentation
- ✅ Postman collection included

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd api
```

2. **Backend Setup**
```bash
cd backend
npm install
# Configure .env file
npm run dev
```

3. **Frontend Setup** (in new terminal)
```bash
cd frontend
npm install
npm start
```

4. **Open in Browser**
```
Frontend: http://localhost:3000
Backend: http://localhost:5000
API Docs: http://localhost:5000/api/docs
```

---

## 📁 Project Structure

```
api/
├── backend/                    # Express.js REST API
│   ├── controllers/           # Business logic
│   ├── models/                # MongoDB schemas (User, Order)
│   ├── routes/                # API endpoints
│   ├── middleware/            # Authentication, error handling
│   ├── utils/                 # Utilities and helpers
│   ├── server.js              # Main server file
│   ├── package.json           # Dependencies
│   └── .env                   # Environment configuration
│
├── frontend/                  # React.js Application
│   ├── src/
│   │   ├── pages/             # Page components (Login, Orders, etc.)
│   │   ├── components/        # Reusable UI components
│   │   ├── services/          # API communication layer
│   │   ├── hooks/             # Custom React hooks
│   │   ├── styles/            # CSS stylesheets
│   │   ├── App.js             # Root component
│   │   └── index.js           # React entry point
│   ├── public/                # Static assets
│   ├── package.json           # Dependencies
│   └── .env                   # Environment configuration
│
└── documentation/             # Comprehensive docs
    ├── API_DOCUMENTATION.md   # Complete API guide
    ├── SETUP_GUIDE.md         # Step-by-step setup
    ├── Postman_Collection.json # API testing collection
    └── README.md              # This file
```

---

## 🔐 Authentication Methods

### Method 1: JWT Token (Recommended for Web Apps)
```bash
# Login to get JWT token
POST /auth/login
Response: { jwtToken: "eyJ..." }

# Use in requests
Authorization: Bearer eyJ...

# Expires in 7 days
```

### Method 2: API Token (Server-to-Server)
```bash
# Get API token after login
GET /auth/api-token
Response: { apiToken: "ecom_..." }

# Use in requests
X-API-Token: ecom_...

# Never expires (permanent)
```

---

## 📚 API Endpoints

### Authentication Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/profile` | Get user profile |
| PUT | `/auth/profile` | Update profile |
| GET | `/auth/api-token` | Get API token |
| POST | `/auth/regenerate-api-token` | Generate new API token |

### Order Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/orders/create` | Create new order |
| GET | `/orders/list` | Get user's orders |
| GET | `/orders/:orderId` | Get order details |
| PUT | `/orders/:orderId/status` | Update order status |
| POST | `/orders/:orderId/cancel` | Cancel order |
| GET | `/orders/admin/all` | Get all orders (admin) |
| PUT | `/orders/admin/:orderId/payment-status` | Update payment status |

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | API health check |

---

## 🔄 API Communication Flow

```
┌─────────────┐
│   Client    │  React Application
│  (Browser)  │
└──────┬──────┘
       │ 1. Login Request
       │ POST /auth/login
       ↓
┌─────────────────────┐
│   Express Server    │  Node.js API
│   (Port: 5000)      │
└─────────┬───────────┘
          │ 2. Validate Credentials
          │ Hash Password Check
          ↓
┌─────────────────────┐
│  MongoDB Database   │  MongoDB
│  (User, Orders)     │
└──────┬──────────────┘
       │ 3. Return User Data
       ↓
┌─────────────────────┐
│ Generate Tokens     │
│ JWT + API Token     │
└──────┬──────────────┘
       │ 4. Response with Tokens
       ↓
┌─────────────┐
│   Client    │  localStorage.setItem()
│ Stores      │
│ Tokens      │
└─────────────┘
       │
       │ 5. Subsequent Requests
       │ Authorization: Bearer <jwt>
       ↓
┌─────────────────────┐
│   Express Server    │  Verify Token
│                     │  Authenticate User
└─────────────────────┘
```

---

## 📋 Sample API Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "9876543210"
  }'
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders/create \
  -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": "PROD-001",
        "productName": "Laptop",
        "quantity": 1,
        "price": 75000
      }
    ],
    "tax": 2000,
    "discount": 1000,
    "paymentMethod": "credit_card",
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA",
      "phone": "9876543210"
    }
  }'
```

### Get Orders
```bash
curl -X GET "http://localhost:5000/api/orders/list?page=1&limit=10" \
  -H "Authorization: Bearer <jwt_token>"
```

---

## 🧪 Testing with Postman

1. **Import Collection**
   - Open Postman
   - Click Import → Select `Postman_Collection.json`

2. **Set Environment Variables**
   - Create new environment
   - Set `base_url = http://localhost:5000/api`
   - Set `jwt_token` after login

3. **Test Endpoints**
   - Register → Get tokens
   - Login → Verify tokens
   - Create Order → Get orderId
   - Get Orders → View all
   - Update Status → Change order state

---

## 🛠️ Configuration

### Backend .env
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_strong_secret_key_min_32_chars
JWT_EXPIRE=7d
NODE_ENV=development
API_BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
```

### Frontend .env
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📊 Database Models

### User Model
```javascript
{
  userId: String (UUID),
  name: String,
  email: String (unique),
  password: String (hashed),
  apiToken: String (unique),
  role: String (customer/admin),
  phone: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  isActive: Boolean,
  createdAt: Date
}
```

### Order Model
```javascript
{
  orderId: String (unique, e.g., ORD-ABC12345),
  userId: String,
  items: [{
    productId: String,
    productName: String,
    quantity: Number,
    price: Number,
    subtotal: Number
  }],
  totalAmount: Number,
  tax: Number,
  discount: Number,
  finalAmount: Number,
  status: String (pending/processing/shipped/delivered/cancelled),
  paymentMethod: String,
  paymentStatus: String (pending/completed/failed/refunded),
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    phone: String
  },
  trackingNumber: String,
  notes: String,
  createdAt: Date
}
```

---

## 🔒 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ API token with regeneration capability
- ✅ CORS protection
- ✅ Input validation and sanitization
- ✅ Error messages don't leak sensitive data
- ✅ Protected admin routes
- ✅ Role-based access control

---

## 📖 Documentation Files

1. **API_DOCUMENTATION.md** - Complete API reference with examples
2. **SETUP_GUIDE.md** - Detailed setup and installation guide
3. **Postman_Collection.json** - Ready-to-use API testing collection

---

## 🚢 Deployment

### Backend Deployment (Heroku Example)
```bash
# Create Heroku app
heroku create ecommerce-order-api

# Set env variables
heroku config:set JWT_SECRET=<strong-key>
heroku config:set MONGODB_URI=<production-db-url>

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel Example)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
REACT_APP_API_URL=<production-api-url>
```

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check MongoDB is running
mongod

# Check port 5000 is free
netstat -ano | findstr :5000

# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Frontend can't connect to API
```bash
# Check CORS configuration in server.js
# Verify .env REACT_APP_API_URL matches backend URL
# Check backend is running on http://localhost:5000
```

### Postman returns 401 Unauthorized
```bash
# Login first to get token
POST /auth/login

# Copy jwtToken from response
# Set Authorization header: Bearer <token>
```

---

## 📈 Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Order tracking map
- [ ] Admin analytics dashboard
- [ ] Real-time order updates (WebSocket)
- [ ] Inventory management
- [ ] User reviews and ratings
- [ ] Two-factor authentication
- [ ] Refresh token implementation
- [ ] Rate limiting

---

## 📝 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

Created as a comprehensive E-Commerce Order Management System with production-ready features.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📞 Support

For issues, questions, or suggestions:
1. Check documentation files
2. Review API examples
3. Test with Postman collection
4. Check server logs: `npm run dev`

---

## 🎯 Key Takeaways

This system demonstrates:
- **RESTful API Design** - Proper endpoint structure
- **Authentication** - JWT + API tokens
- **Database Design** - MongoDB with Mongoose
- **Frontend Integration** - React with Axios
- **Error Handling** - Comprehensive error management
- **Documentation** - Complete API docs
- **Security** - Password hashing, token validation
- **Scalability** - Ready for production deployment

---

## ✅ Quick Verification Checklist

After setup, verify these work:
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] MongoDB connected
- [ ] Register user → Get tokens
- [ ] Login → Access protected routes
- [ ] Create order → Get orderId
- [ ] View orders → See list with pagination
- [ ] Update order status
- [ ] Cancel order
- [ ] Postman tests pass
- [ ] API documentation accessible

---

**Ready to deploy? Check [SETUP_GUIDE.md](./documentation/SETUP_GUIDE.md) for detailed instructions!**

Happy coding! 🚀
