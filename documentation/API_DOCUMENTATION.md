# E-Commerce Order Management System - Complete API Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Base URL & Environment](#base-url--environment)
3. [Authentication](#authentication)
4. [API Communication Flow](#api-communication-flow)
5. [Authentication Endpoints](#authentication-endpoints)
6. [Order Endpoints](#order-endpoints)
7. [Status Codes](#status-codes)
8. [Testing with Postman](#testing-with-postman)
9. [Common Errors & Solutions](#common-errors--solutions)

---

## Overview

E-Commerce Order Management System is a comprehensive REST API for managing orders in an e-commerce platform. It supports:

- **User Authentication** (Registration, Login)
- **API Token Management** (Generate, Regenerate)
- **Order Management** (Create, Read, Update, Cancel)
- **Admin Functions** (View all orders, Update payment status)
- **Pagination & Filtering** (Page-based pagination with status filters)

**Version:** 1.0.0  
**API Type:** RESTful JSON API  
**Authentication:** JWT Tokens + API Tokens

---

## Base URL & Environment

### Development
```
Base URL: http://localhost:5000/api
Frontend: http://localhost:3000
```

### Environment Variables
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
API_BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
```

---

## Authentication

### Two Authentication Methods

#### 1. JWT Token (Short-lived, Session-based)
- **Validity:** 7 days (configurable)
- **Format:** Bearer token
- **Usage:** Best for interactive web applications
- **Header:** `Authorization: Bearer <token>`

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
```

#### 2. API Token (Permanent, Application-level)
- **Validity:** Permanent until regenerated
- **Format:** Custom token (ecom_<uuid>_<timestamp>)
- **Usage:** Best for server-to-server communication
- **Methods:**
  - Header: `X-API-Token: <token>`
  - Query Param: `?api_token=<token>`

```bash
# Method 1: Header
curl -X GET http://localhost:5000/api/auth/profile \
  -H "X-API-Token: ecom_550e8400-e29b-41d4_abc123"

# Method 2: Query Parameter
curl -X GET "http://localhost:5000/api/auth/profile?api_token=ecom_550e8400..."
```

### Token Storage (Frontend)
```javascript
// After Login/Register
localStorage.setItem('jwtToken', response.data.jwtToken);
localStorage.setItem('apiToken', response.data.apiToken);

// Using in Requests
const headers = {
  'Authorization': `Bearer ${localStorage.getItem('jwtToken')}`,
  // OR
  'X-API-Token': localStorage.getItem('apiToken')
};
```

---

## API Communication Flow

### Complete Request-Response Cycle

```
┌─────────────┐
│   Client    │
│  (React)    │
└──────┬──────┘
       │ 1. POST /auth/login
       │    { email, password }
       ↓
┌─────────────────────┐
│  API Server         │
│  (Express.js)       │
└─────────┬───────────┘
          │ 2. Validate credentials
          │    Hash password check
          ↓
┌─────────────────────┐
│  MongoDB Database   │
│  (User Collection)  │
└──────┬──────────────┘
       │ 3. Return user
       ↓
┌─────────────────────┐
│ Generate Tokens     │
│ JWT + API Token     │
└──────┬──────────────┘
       │ 4. Response
       │ {
       │   jwtToken: "...",
       │   apiToken: "...",
       │   user: {...}
       │ }
       ↓
┌─────────────┐
│   Client    │
│  Store in   │
│ localStorage│
└─────────────┘
```

### Subsequent Requests with Authentication

```
┌──────────────────────┐
│ Client (React App)   │
└──────────┬───────────┘
           │ 1. axios interceptor
           │    adds token to header
           ↓
┌──────────────────────┐
│ Request Headers:     │
│ Authorization:       │
│ Bearer <jwtToken>    │
│           OR         │
│ X-API-Token: <token> │
└──────────┬───────────┘
           │ 2. HTTP Request
           ↓
┌──────────────────────┐
│ Express Middleware   │
│ authenticateJWT()    │
│ OR                   │
│ authenticateAPIToken │
└──────────┬───────────┘
           │ 3. Verify token
           │    Decode JWT/Check API Token
           ↓
┌──────────────────────┐
│ MongoDB              │
│ Find User by API Token
│ OR decode JWT ID     │
└──────────┬───────────┘
           │ 4. Attach user to req.user
           ↓
┌──────────────────────┐
│ Route Handler        │
│ (Controller)         │
└──────────────────────┘
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Description:** Create a new user account and receive JWT and API tokens

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "address": {
    "street": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "jwtToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "apiToken": "ecom_550e8400-e29b-41d4_abc123_1234567890",
    "role": "customer"
  },
  "timestamp": "2024-04-18T10:30:00.000Z"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "User already exists with that email",
  "timestamp": "2024-04-18T10:30:00.000Z"
}
```

---

### 2. Login User
**POST** `/auth/login`

**Description:** Authenticate user and receive tokens

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "jwtToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "apiToken": "ecom_550e8400-e29b-41d4_abc123_1234567890",
    "role": "customer"
  },
  "timestamp": "2024-04-18T10:35:00.000Z"
}
```

---

### 3. Get User Profile
**GET** `/auth/profile`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile retrieved successfully",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": {
      "street": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "role": "customer",
    "isActive": true,
    "createdAt": "2024-04-18T10:30:00.000Z"
  },
  "timestamp": "2024-04-18T10:40:00.000Z"
}
```

---

### 4. Update User Profile
**PUT** `/auth/profile`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "phone": "9876543211",
  "address": {
    "street": "456 Oak Avenue",
    "city": "Boston",
    "state": "MA",
    "zipCode": "02115",
    "country": "USA"
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile updated successfully",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe Updated",
    "email": "john@example.com",
    "phone": "9876543211",
    "address": { ... }
  },
  "timestamp": "2024-04-18T10:45:00.000Z"
}
```

---

### 5. Get API Token
**GET** `/auth/api-token`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "API Token retrieved successfully",
  "data": {
    "apiToken": "ecom_550e8400-e29b-41d4_abc123_1234567890",
    "userId": "550e8400-e29b-41d4-a716-446655440000"
  },
  "timestamp": "2024-04-18T10:50:00.000Z"
}
```

---

### 6. Regenerate API Token
**POST** `/auth/regenerate-api-token`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "API Token regenerated successfully",
  "data": {
    "apiToken": "ecom_new-token-uuid_timestamp",
    "userId": "550e8400-e29b-41d4-a716-446655440000"
  },
  "timestamp": "2024-04-18T10:55:00.000Z"
}
```

**Note:** Old API token becomes invalid immediately after regeneration.

---

## Order Endpoints

### 1. Create Order
**POST** `/orders/create`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
X-API-Token: <apiToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "items": [
    {
      "productId": "PROD-001",
      "productName": "Laptop",
      "quantity": 1,
      "price": 75000
    },
    {
      "productId": "PROD-002",
      "productName": "Mouse",
      "quantity": 2,
      "price": 500
    }
  ],
  "tax": 2000,
  "discount": 1000,
  "paymentMethod": "credit_card",
  "shippingAddress": {
    "street": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "9876543210"
  },
  "notes": "Please deliver after 5 PM"
}
```

**Payment Methods:**
- `credit_card`
- `debit_card`
- `paypal`
- `upi`
- `cash_on_delivery`

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Order created successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "items": [
      {
        "productId": "PROD-001",
        "productName": "Laptop",
        "quantity": 1,
        "price": 75000,
        "subtotal": 75000
      },
      {
        "productId": "PROD-002",
        "productName": "Mouse",
        "quantity": 2,
        "price": 500,
        "subtotal": 1000
      }
    ],
    "totalAmount": 76000,
    "tax": 2000,
    "discount": 1000,
    "finalAmount": 77000,
    "status": "pending",
    "paymentStatus": "pending",
    "paymentMethod": "credit_card",
    "shippingAddress": { ... },
    "createdAt": "2024-04-18T11:00:00.000Z"
  },
  "timestamp": "2024-04-18T11:00:00.000Z"
}
```

---

### 2. Get All Orders (User)
**GET** `/orders/list`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Query Parameters:**
```
?page=1&limit=10&status=pending&paymentStatus=pending
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [
      {
        "orderId": "ORD-ABC12345",
        "userId": "550e8400-...",
        "items": [ ... ],
        "totalAmount": 76000,
        "tax": 2000,
        "discount": 1000,
        "finalAmount": 77000,
        "status": "pending",
        "paymentStatus": "pending",
        "paymentMethod": "credit_card",
        "shippingAddress": { ... },
        "createdAt": "2024-04-18T11:00:00.000Z",
        "updatedAt": "2024-04-18T11:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 5,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  },
  "timestamp": "2024-04-18T11:05:00.000Z"
}
```

---

### 3. Get Order by ID
**GET** `/orders/:orderId`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Example:**
```
GET /orders/ORD-ABC12345
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order retrieved successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "userId": "550e8400-...",
    "items": [ ... ],
    "totalAmount": 76000,
    "tax": 2000,
    "discount": 1000,
    "finalAmount": 77000,
    "status": "pending",
    "paymentStatus": "pending",
    "paymentMethod": "credit_card",
    "trackingNumber": null,
    "shippingAddress": { ... },
    "createdAt": "2024-04-18T11:00:00.000Z",
    "updatedAt": "2024-04-18T11:00:00.000Z"
  },
  "timestamp": "2024-04-18T11:10:00.000Z"
}
```

---

### 4. Update Order Status
**PUT** `/orders/:orderId/status`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "shipped",
  "trackingNumber": "TR123456789",
  "notes": "Order shipped via Express Delivery"
}
```

**Valid Statuses:**
- `pending` - Order placed, awaiting processing
- `processing` - Being prepared for shipment
- `shipped` - In transit
- `delivered` - Delivered to customer
- `cancelled` - Order has been cancelled

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order status updated successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "status": "shipped",
    "trackingNumber": "TR123456789",
    "notes": "Order shipped via Express Delivery",
    "updatedAt": "2024-04-18T11:15:00.000Z",
    ...
  },
  "timestamp": "2024-04-18T11:15:00.000Z"
}
```

---

### 5. Cancel Order
**POST** `/orders/:orderId/cancel`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Request Body:**
```json
// Empty body - no parameters needed
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order cancelled successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "status": "cancelled",
    "paymentStatus": "refunded",
    "updatedAt": "2024-04-18T11:20:00.000Z",
    ...
  },
  "timestamp": "2024-04-18T11:20:00.000Z"
}
```

**Note:** Only orders with status `pending`, `processing` can be cancelled.

---

### 6. Get All Orders (Admin)
**GET** `/orders/admin/all`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
```

**Requirements:**
- User must have `role: admin`

**Query Parameters:**
```
?page=1&limit=10&status=shipped&userId=USER123
```

**Response:** Same structure as user order list, but includes all users' orders

---

### 7. Update Payment Status (Admin)
**PUT** `/orders/admin/:orderId/payment-status`

**Headers Required:**
```
Authorization: Bearer <jwtToken>
Content-Type: application/json
```

**Requirements:**
- User must have `role: admin`

**Request Body:**
```json
{
  "paymentStatus": "completed"
}
```

**Valid Payment Statuses:**
- `pending` - Awaiting payment
- `completed` - Payment received
- `failed` - Payment failed
- `refunded` - Refund processed

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Payment status updated successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "paymentStatus": "completed",
    "updatedAt": "2024-04-18T11:25:00.000Z",
    ...
  },
  "timestamp": "2024-04-18T11:25:00.000Z"
}
```

---

## Status Codes

| Code | Status | Meaning |
|------|--------|---------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request data |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Access denied (e.g., admin-only endpoint) |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

---

## Testing with Postman

### Step 1: Import Collection
1. Open Postman
2. Click **Import** → **From Raw Text**
3. Copy content from `Postman_Collection.json`
4. Click **Continue** → **Import**

### Step 2: Set Environment Variables
1. In Postman, go to **Environments**
2. Click **Create New**
3. Set these variables:
   ```
   base_url: http://localhost:5000/api
   jwt_token: [will be set after login]
   api_token: [will be set after login]
   ```

### Step 3: Test Registration
1. Go to **Authentication** → **Register User**
2. Click **Send**
3. Copy `jwtToken` from response
4. In **Environment**, paste it to `{{jwt_token}}`

### Step 4: Test Login
1. Go to **Authentication** → **Login User**
2. Click **Send**
3. Copy both tokens from response
4. Update environment variables

### Step 5: Test Protected Routes
- Now you can test any endpoint under **Orders**
- Tokens are automatically added via `{{jwt_token}}`

### Example: Create Order in Postman
```
1. Click "Orders" → "Create Order"
2. Modify the body with your own product details:
   - Change productId, productName, price, quantity
   - Update shipping address
3. Click SEND
4. Response will show orderId like "ORD-ABC12345"
5. Copy this orderId
6. Test other endpoints with this orderId
```

---

## Common Errors & Solutions

### Error 1: "No token provided"
**Problem:** Request sent without Authorization header

**Solution:**
```bash
# Add Bearer token
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <your-jwt-token>"

# OR use API Token
curl -X GET http://localhost:5000/api/auth/profile \
  -H "X-API-Token: <your-api-token>"
```

### Error 2: "Invalid or expired token"
**Problem:** JWT token expired (7 days by default)

**Solution:**
```javascript
// Check token expiration
if (tokenExpired) {
  // Login again to get new token
  // Or use API Token which doesn't expire
  localStorage.setItem('apiToken', apiToken);
  headers['X-API-Token'] = apiToken;
}
```

### Error 3: "User already exists"
**Problem:** Email already registered

**Solution:**
```bash
# Use different email or login if account exists
POST /auth/login
{
  "email": "different@example.com",
  "password": "password123"
}
```

### Error 4: "Order not found"
**Problem:** Invalid orderId or doesn't belong to user

**Solution:**
```javascript
// Get correct orderId first
GET /orders/list  // to see your orders
// Then use the correct orderId
GET /orders/ORD-CORRECT-ID
```

### Error 5: "Cannot cancel order"
**Problem:** Order status doesn't allow cancellation

**Solution:**
```
Valid statuses for cancellation: pending, processing
Can't cancel: shipped, delivered, cancelled

Check order status first:
GET /orders/{orderId}
Look at status field
```

---

## Frontend Integration Example

### React API Service
```javascript
// services/apiService.js
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

// Add token to every request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwtToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Export for use in components
export const orderService = {
  createOrder: (data) => apiClient.post('/orders/create', data),
  getOrders: (page, limit) => 
    apiClient.get(`/orders/list?page=${page}&limit=${limit}`),
  getOrder: (id) => apiClient.get(`/orders/${id}`),
  updateStatus: (id, data) => 
    apiClient.put(`/orders/${id}/status`, data),
  cancelOrder: (id) => apiClient.post(`/orders/${id}/cancel`)
};
```

### React Component Usage
```javascript
import { orderService } from '../services/apiService';

function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    orderService.getOrders(1, 10)
      .then(res => setOrders(res.data.data.orders))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      {orders.map(order => (
        <div key={order.orderId}>
          <h3>{order.orderId}</h3>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## Security Best Practices

1. **Never commit secrets:** Use `.env` files
2. **Use HTTPS in production:** Change to `https://` in production
3. **Token rotation:** Implement refresh tokens for JWT
4. **CORS:** Only allow trusted domains
5. **Rate limiting:** Implement to prevent abuse
6. **Input validation:** Done on server and client
7. **HTTPS headers:** Use security headers in production

---

## Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Change `NODE_ENV` to `production`
- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Configure CORS with production domain
- [ ] Set up MongoDB Atlas (production database)
- [ ] Deploy on hosting (Heroku, AWS, Railway, etc.)
- [ ] Set up SSL certificate
- [ ] Test all endpoints in production
- [ ] Implement monitoring and logging

---

## Support

For issues or questions:
1. Check Common Errors section
2. Review API documentation
3. Test with Postman collection
4. Check server logs: `npm run dev`

