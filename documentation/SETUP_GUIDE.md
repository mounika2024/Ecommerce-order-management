# E-Commerce Order Management System - Setup Guide

## Quick Start Guide

This document provides step-by-step instructions to set up and run the E-Commerce Order Management System.

---

## Prerequisites

Before you begin, ensure you have installed:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **MongoDB** (Local or Cloud)
   - Local: Download from https://www.mongodb.com/try/download/community
   - Cloud: MongoDB Atlas (https://www.mongodb.com/cloud/atlas)

3. **Git** (Optional)
   - Download: https://git-scm.com/download

4. **Postman** (For API Testing)
   - Download: https://www.postman.com/downloads/

5. **Code Editor**
   - VS Code: https://code.visualstudio.com/

---

## Project Structure

```
api/
├── backend/                    # Express.js REST API
│   ├── controllers/           # Business logic
│   ├── models/               # MongoDB schemas
│   ├── routes/               # API endpoints
│   ├── middleware/           # Auth, error handling
│   ├── utils/                # Helpers, token utils
│   ├── server.js             # Main server file
│   ├── package.json          # Dependencies
│   └── .env                  # Environment variables
│
├── frontend/                  # React.js Application
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable components
│   │   ├── services/         # API communication
│   │   ├── hooks/            # Custom hooks
│   │   ├── styles/           # CSS files
│   │   ├── App.js            # Main app component
│   │   └── index.js          # React entry
│   ├── public/               # Static files
│   ├── package.json          # Dependencies
│   └── .env                  # Environment variables
│
└── documentation/            # API docs & Postman
    ├── API_DOCUMENTATION.md  # Complete API guide
    ├── SETUP_GUIDE.md        # This file
    └── Postman_Collection.json # API collection
```

---

## Step 1: Backend Setup

### 1.1 Navigate to Backend Folder
```bash
cd backend
```

### 1.2 Install Dependencies
```bash
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB driver)
- jsonwebtoken (JWT authentication)
- bcryptjs (password hashing)
- cors (cross-origin requests)
- dotenv (environment variables)
- uuid (unique IDs)

### 1.3 Configure MongoDB

#### Option A: Local MongoDB
```bash
# Start MongoDB locally
# Windows:
mongod

# Mac:
brew services start mongodb-community

# Linux:
sudo service mongod start
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_db
   ```

### 1.4 Update Environment Variables

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_super_secret_key_min_32_chars_long_change_this
JWT_EXPIRE=7d
NODE_ENV=development
API_BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
```

### 1.5 Start Backend Server
```bash
# Development (with auto-reload)
npm run dev

# OR production
npm start
```

**Expected Output:**
```
🚀 E-Commerce Order Management API running on http://localhost:5000
📚 API Documentation: http://localhost:5000/api/docs
💚 Health Check: http://localhost:5000/api/health
```

### 1.6 Test Backend is Running
```bash
curl http://localhost:5000/api/health

# Expected Response:
# {
#   "success": true,
#   "message": "E-Commerce Order Management API is running"
# }
```

---

## Step 2: Frontend Setup

### 2.1 Open New Terminal Tab
In a new terminal window:

```bash
cd frontend
```

### 2.2 Install Dependencies
```bash
npm install
```

This will install:
- react (UI library)
- react-router-dom (routing)
- axios (HTTP client)

### 2.3 Verify Environment Variables

Check `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 2.4 Start React Development Server
```bash
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view ecommerce-order-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### 2.5 Browser Opens Automatically
- If not, open: http://localhost:3000
- You should see the login page

---

## Step 3: Test the Application

### 3.1 Create User Account
1. Go to http://localhost:3000
2. Click **"Register here"**
3. Fill form with:
   ```
   Name: Test User
   Email: test@example.com
   Password: password123
   Phone: 9876543210
   Address: (Optional)
   ```
4. Click **Register**
5. You'll be redirected to Orders page

### 3.2 Test API Endpoints (Postman)

1. **Import Postman Collection:**
   - Open Postman
   - Click **Import**
   - Select `documentation/Postman_Collection.json`

2. **Set Variables:**
   - In Postman, click **Environments**
   - Create new environment
   - Set `base_url = http://localhost:5000/api`

3. **Test Login:**
   - Go to **Authentication → Login User**
   - Change email to `test@example.com`
   - Click **Send**
   - Copy `jwtToken` from response
   - Paste into environment variable `{{jwt_token}}`

4. **Test Order Creation:**
   - Go to **Orders → Create Order**
   - Modify items as needed
   - Click **Send**
   - Response shows `orderId`

5. **Get Your Orders:**
   - Go to **Orders → Get All Orders**
   - Click **Send**
   - Shows all your orders with pagination

---

## Step 4: Common Setup Issues & Solutions

### Issue: MongoDB Connection Error
```
Error: MongooseError: Cannot connect to MongoDB
```

**Solution:**
```bash
# Check if MongoDB is running
# Windows: Open Services and look for MongoDB
# Mac: brew services list | grep mongodb
# Linux: sudo service mongod status

# If not running, start it:
# Windows: mongod
# Mac: brew services start mongodb-community
# Linux: sudo service mongod start
```

### Issue: Port 5000 Already in Use
```
Error: listen EADDRINUSE :::5000
```

**Solution:**
```bash
# Windows: 
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>

# OR change PORT in .env to 5001
```

### Issue: CORS Error in Frontend
```
Error: Access to XMLHttpRequest blocked by CORS
```

**Solution:**
- Ensure backend is running
- Check `CORS` configuration in `server.js`
- Verify `FRONTEND_URL` in `.env`

### Issue: Postman Request Returns 401
```
{
  "success": false,
  "message": "No token provided"
}
```

**Solution:**
1. Go to **Authentication → Login User**
2. Click **Send**
3. Copy `jwtToken` from response
4. In environment, set `{{jwt_token}}` to this value

---

## Step 5: API Workflow Example

### Complete Order Creation Flow

**User Journey:**
```
1. Register/Login (get JWT token)
   ↓
2. Browse your orders (optional)
   ↓
3. Create new order with items
   ↓
4. Make payment (simulated)
   ↓
5. Track order status
```

**API Calls Sequence:**

```bash
# 1. Register
POST /auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
Response: { jwtToken, apiToken, user }

# 2. Create Order
POST /orders/create
Headers: Authorization: Bearer <jwtToken>
Body: {
  "items": [...],
  "paymentMethod": "credit_card",
  "shippingAddress": {...}
}
Response: { orderId, status, finalAmount }

# 3. Get Order
GET /orders/ORD-ABC12345
Headers: Authorization: Bearer <jwtToken>
Response: { order details }

# 4. Update Status
PUT /orders/ORD-ABC12345/status
Headers: Authorization: Bearer <jwtToken>
Body: { "status": "shipped", "trackingNumber": "..." }
Response: { updated order }
```

---

## Step 6: Authentication & Tokens Explained

### JWT Token (Short-lived)
```javascript
// After Login/Register:
{
  "jwtToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "7d"
}

// Use in Header:
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// Expires after 7 days - need to login again
```

### API Token (Permanent)
```javascript
// After Login/Register:
{
  "apiToken": "ecom_550e8400-e29b-41d4_abc123_1234567890"
}

// Use in Header:
X-API-Token: ecom_550e8400-e29b-41d4_abc123_1234567890

// Never expires - use for server-to-server communication
// Can regenerate anytime (old token becomes invalid)
```

### Frontend Token Storage
```javascript
// src/services/apiClient.js
localStorage.setItem('jwtToken', response.data.jwtToken);
localStorage.setItem('apiToken', response.data.apiToken);

// Automatically added to all requests via interceptor
```

---

## Step 7: Testing Checklist

Complete these tests to verify everything works:

### Registration Flow
- [ ] Click Register
- [ ] Fill all required fields
- [ ] Submit form
- [ ] Get tokens in response
- [ ] Redirected to Orders page
- [ ] Can see "Welcome [Name]" message

### Login Flow
- [ ] Click Login
- [ ] Enter email and password
- [ ] Receive JWT token
- [ ] Token saved in localStorage
- [ ] Can access protected routes

### Order Creation
- [ ] Click "Create Order"
- [ ] Add multiple items
- [ ] Fill shipping address
- [ ] Select payment method
- [ ] Click "Create Order"
- [ ] See success message
- [ ] Order appears in list

### Order Management
- [ ] View order details
- [ ] Update order status
- [ ] Cancel pending order
- [ ] See status changes

### Postman Testing
- [ ] Import collection
- [ ] Test registration endpoint
- [ ] Test login endpoint
- [ ] Test create order endpoint
- [ ] Test get orders endpoint
- [ ] Test update status endpoint

---

## Step 8: Production Deployment

Before deploying to production:

1. **Update Secrets:**
   ```env
   JWT_SECRET=<strong-random-key-min-32-chars>
   MONGODB_URI=<production-mongodb-url>
   NODE_ENV=production
   FRONTEND_URL=<production-frontend-domain>
   ```

2. **Build Frontend:**
   ```bash
   cd frontend
   npm run build
   ```

3. **Use Production Database:**
   - Set up MongoDB Atlas
   - Use connection string in MONGODB_URI

4. **Deploy Options:**
   - **Backend:** Heroku, Railway, AWS EC2, DigitalOcean
   - **Frontend:** Vercel, Netlify, AWS S3

5. **Update URLs:**
   - Change `http://localhost:5000` to production URL
   - Update CORS origins
   - Enable HTTPS

---

## Next Steps

1. **Customize:**
   - Add more fields to orders
   - Implement payment gateway integration
   - Add email notifications
   - Implement search/filtering

2. **Enhance Security:**
   - Set strong JWT_SECRET
   - Implement rate limiting
   - Add input validation on frontend
   - Use HTTPS everywhere

3. **Add Features:**
   - Order tracking with map
   - Email notifications
   - Admin dashboard
   - Product inventory management
   - User reviews

4. **Monitor:**
   - Set up logging
   - Monitor API performance
   - Track errors and bugs
   - Monitor database performance

---

## Support Resources

- **Documentation:** `/documentation/API_DOCUMENTATION.md`
- **Postman Collection:** `/documentation/Postman_Collection.json`
- **Express Docs:** https://expressjs.com/
- **React Docs:** https://react.dev/
- **MongoDB Docs:** https://docs.mongodb.com/
- **JWT Guide:** https://jwt.io/

---

## Troubleshooting

### Both servers running but can't connect
1. Check if ports 3000 and 5000 are open
2. Check firewall settings
3. Try `localhost` instead of `127.0.0.1`

### Database errors
1. Verify MongoDB connection string
2. Check MongoDB is running
3. Verify credentials for MongoDB Atlas

### CORS errors
1. Ensure backend has CORS enabled
2. Check `FRONTEND_URL` in .env matches actual frontend URL
3. Clear browser cache and cookies

### Token not working
1. Make sure token is fresh (not expired)
2. Check token format (should start with `Bearer ` in header)
3. Verify token string has no extra spaces

---

## Congratulations! 🎉

Your E-Commerce Order Management System is ready to use!

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000
- **API Docs:** http://localhost:5000/api/docs
- **Postman:** Import `Postman_Collection.json`

Happy coding!
