# Postman Testing Checklist

Complete this checklist to verify all API endpoints work correctly.

## Environment Setup
- [ ] Import `Postman_Collection.json` in Postman
- [ ] Create Environment named "Development"
- [ ] Set `base_url = http://localhost:5000/api`
- [ ] Backend server running on http://localhost:5000

---

## Authentication Tests

### 1. Register User
**Endpoint:** POST `/auth/register`

**Steps:**
1. Click "Authentication" → "Register User"
2. Modify email if needed
3. Click SEND
4. ✓ Should return 201 Created
5. ✓ Response contains `jwtToken` and `apiToken`
6. ✓ Copy `jwtToken` to environment variable

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "userId": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "jwtToken": "eyJ...",
    "apiToken": "ecom_...",
    "role": "customer"
  }
}
```

**Tests:**
- [ ] Response code is 201
- [ ] success is true
- [ ] jwtToken starts with "eyJ"
- [ ] apiToken starts with "ecom_"
- [ ] userId is UUID format

---

### 2. Login User
**Endpoint:** POST `/auth/login`

**Steps:**
1. Click "Authentication" → "Login User"
2. Update email to your registered email
3. Update password to your password
4. Click SEND
5. ✓ Should return 200 OK
6. ✓ Response contains tokens
7. ✓ Update environment variables with new tokens

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "userId": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "jwtToken": "eyJ...",
    "apiToken": "ecom_...",
    "role": "customer"
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] success is true
- [ ] jwtToken present
- [ ] Email matches registered email
- [ ] Tokens updated in environment

---

### 3. Get User Profile
**Endpoint:** GET `/auth/profile`

**Headers Required:**
- Authorization: Bearer {{jwt_token}}

**Steps:**
1. Click "Authentication" → "Get User Profile"
2. Verify Authorization header has Bearer token
3. Click SEND
4. ✓ Should return 200 OK
5. ✓ Response contains user information

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile retrieved successfully",
  "data": {
    "userId": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": {...},
    "role": "customer",
    "isActive": true,
    "createdAt": "2024-04-18T..."
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] success is true
- [ ] User data matches registration
- [ ] Role is "customer"
- [ ] isActive is true

---

### 4. Update User Profile
**Endpoint:** PUT `/auth/profile`

**Steps:**
1. Click "Authentication" → "Update User Profile"
2. Modify request body if needed
3. Click SEND
4. ✓ Should return 200 OK
5. ✓ Updated fields return in response

**Expected Response Fields Changed:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile updated successfully",
  "data": {
    "name": "John Doe Updated",  // ← Changed
    "phone": "9876543211",       // ← Changed
    "address": {                  // ← Changed
      "street": "456 Oak Avenue"
    }
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] name updated to new value
- [ ] address updated correctly
- [ ] success is true

---

### 5. Get API Token
**Endpoint:** GET `/auth/api-token`

**Steps:**
1. Click "Authentication" → "Get API Token"
2. Verify Bearer token in header
3. Click SEND
4. ✓ Should return 200 OK
5. ✓ Response contains apiToken

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "API Token retrieved successfully",
  "data": {
    "apiToken": "ecom_...",
    "userId": "..."
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] apiToken present
- [ ] apiToken starts with "ecom_"
- [ ] userId matches

---

### 6. Regenerate API Token
**Endpoint:** POST `/auth/regenerate-api-token`

**Steps:**
1. Note current apiToken value
2. Click "Authentication" → "Regenerate API Token"
3. Click SEND
4. ✓ Should return 200 OK
5. ✓ New apiToken differs from old one
6. ✓ Old token becomes invalid

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "API Token regenerated successfully",
  "data": {
    "apiToken": "ecom_...",  // ← Different from before
    "userId": "..."
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] New apiToken is different
- [ ] New token starts with "ecom_"
- [ ] Old token no longer works

---

## Order Management Tests

### 1. Create Order
**Endpoint:** POST `/orders/create`

**Headers Required:**
- Authorization: Bearer {{jwt_token}}
- Content-Type: application/json

**Steps:**
1. Click "Orders" → "Create Order"
2. Review request body - modify items if needed
3. Click SEND
4. ✓ Should return 201 Created
5. ✓ Response contains orderId (format: ORD-XXXXXXXX)
6. ✓ Copy orderId for subsequent tests

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Order created successfully",
  "data": {
    "orderId": "ORD-ABC12345",  // ← Save this!
    "userId": "...",
    "items": [
      {
        "productId": "PROD-001",
        "productName": "Laptop",
        "quantity": 1,
        "price": 75000,
        "subtotal": 75000
      }
    ],
    "totalAmount": 76000,
    "tax": 2000,
    "discount": 1000,
    "finalAmount": 77000,
    "status": "pending",
    "paymentStatus": "pending",
    "paymentMethod": "credit_card",
    "shippingAddress": {...},
    "createdAt": "2024-04-18T..."
  }
}
```

**Tests:**
- [ ] Response code is 201
- [ ] orderId format is ORD-XXXXXXXX
- [ ] status is "pending"
- [ ] paymentStatus is "pending"
- [ ] finalAmount = totalAmount + tax - discount
- [ ] All items included

---

### 2. Get All Orders
**Endpoint:** GET `/orders/list`

**Query Parameters:**
- page=1
- limit=10
- status=pending (optional)

**Steps:**
1. Click "Orders" → "Get All Orders (Paginated)"
2. Verify Bearer token in header
3. Click SEND
4. ✓ Should return 200 OK
5. ✓ Response contains paginated orders

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [
      {
        "orderId": "ORD-ABC12345",
        "status": "pending",
        ...
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] orders array contains at least one order
- [ ] pagination.page = 1
- [ ] pagination.total shows correct count
- [ ] All created orders visible

---

### 3. Get Order by ID
**Endpoint:** GET `/orders/:orderId`

**Steps:**
1. Use orderId from "Create Order" response
2. Click "Orders" → "Get Order By ID"
3. Update path with your orderId: `/orders/ORD-ABC12345`
4. Click SEND
5. ✓ Should return 200 OK
6. ✓ Response contains order details

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order retrieved successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "userId": "...",
    "items": [...],
    "status": "pending",
    "paymentStatus": "pending",
    ...
  }
}
```

**Tests:**
- [ ] Response code is 200
- [ ] Order data matches creation response
- [ ] orderId matches requested ID
- [ ] All fields present

---

### 4. Update Order Status
**Endpoint:** PUT `/orders/:orderId/status`

**Steps:**
1. Click "Orders" → "Update Order Status"
2. Update path with orderId: `/orders/ORD-ABC12345`
3. Modify request body status to "shipped"
4. Add trackingNumber: "TR123456789"
5. Click SEND
6. ✓ Should return 200 OK
7. ✓ Status changed to "shipped"

**Request Body:**
```json
{
  "status": "shipped",
  "trackingNumber": "TR123456789",
  "notes": "Order shipped via Express Delivery"
}
```

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order status updated successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "status": "shipped",  // ← Changed!
    "trackingNumber": "TR123456789",  // ← Added!
    "notes": "Order shipped via Express Delivery",
    "updatedAt": "2024-04-18T..."
  }
}
```

**Valid Status Values:**
- [ ] Test with "pending"
- [ ] Test with "processing"
- [ ] Test with "shipped"
- [ ] Test with "delivered"

**Tests:**
- [ ] Response code is 200
- [ ] status updated to new value
- [ ] trackingNumber saved
- [ ] updatedAt is recent timestamp

---

### 5. Cancel Order
**Endpoint:** POST `/orders/:orderId/cancel`

**Steps:**
1. Create a new order first (if needed)
2. Click "Orders" → "Cancel Order"
3. Update path with orderId: `/orders/ORD-ABC12345`
4. Leave body empty
5. Click SEND
6. ✓ Should return 200 OK if status is "pending"
7. ✓ Status changes to "cancelled"
8. ✓ paymentStatus changes to "refunded"

**Expected Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order cancelled successfully",
  "data": {
    "orderId": "ORD-ABC12345",
    "status": "cancelled",  // ← Changed!
    "paymentStatus": "refunded",  // ← Changed!
    "updatedAt": "2024-04-18T..."
  }
}
```

**Tests:**
- [ ] Cancelled order returns 200
- [ ] status = "cancelled"
- [ ] paymentStatus = "refunded"
- [ ] Shipped order returns 400 error (can't cancel)

---

## Error Handling Tests

### Test 1: Missing Token
**Endpoint:** GET `/auth/profile`

**Steps:**
1. Remove Authorization header
2. Click SEND
3. ✓ Should return 401 Unauthorized

**Expected Response:**
```json
{
  "success": false,
  "statusCode": 401,
  "message": "No token provided. Please include Authorization header with Bearer token"
}
```

**Tests:**
- [ ] Response code is 401
- [ ] success is false
- [ ] Message is clear about missing token

---

### Test 2: Invalid Token
**Endpoint:** GET `/auth/profile`

**Steps:**
1. Set Authorization: Bearer invalid_token_xyz
2. Click SEND
3. ✓ Should return 401 Unauthorized

**Expected Response:**
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Invalid or expired token"
}
```

**Tests:**
- [ ] Response code is 401
- [ ] success is false

---

### Test 3: Invalid Order ID
**Endpoint:** GET `/orders/INVALID-ID`

**Steps:**
1. Click "Orders" → "Get Order By ID"
2. Change orderId path to "INVALID-ID"
3. Click SEND
4. ✓ Should return 404 Not Found

**Expected Response:**
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Order not found"
}
```

**Tests:**
- [ ] Response code is 404
- [ ] success is false
- [ ] Helpful error message

---

### Test 4: Invalid Request Body
**Endpoint:** POST `/orders/create`

**Steps:**
1. Click "Orders" → "Create Order"
2. Remove all items from array: `"items": []`
3. Click SEND
4. ✓ Should return 400 Bad Request

**Expected Response:**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Items array is required and must not be empty"
}
```

**Tests:**
- [ ] Response code is 400
- [ ] success is false
- [ ] Validation message is helpful

---

## Summary Checklist

### All Tests Passed?
- [ ] Authentication (6/6 tests)
- [ ] Order Creation (1/1 tests)
- [ ] Order Retrieval (2/2 tests)
- [ ] Order Updates (2/2 tests)
- [ ] Error Handling (4/4 tests)

### Total Tests: 15/15 ✓

---

## Common Issues & Solutions

### Issue: Token Not Valid
**Solution:**
1. Login again to get fresh token
2. Copy new jwtToken to environment
3. Make sure Bearer is before token

### Issue: Order Not Found
**Solution:**
1. Make sure orderId starts with "ORD-"
2. Copy exact orderId from create response
3. Check order belongs to logged-in user

### Issue: CORS Error
**Solution:**
1. Check backend is running
2. Verify Port 5000 is correct
3. Check FRONT_END_URL in backend .env

### Issue: Database Connection Error
**Solution:**
1. Ensure MongoDB is running
2. Check MONGODB_URI in .env
3. If using Atlas, verify connection string

---

## Performance Notes

All requests should respond within:
- Authentication: < 500ms
- Order operations: < 1000ms
- Database queries: < 2000ms

If slower, check:
- MongoDB performance
- Network latency
- Server resources

---

## Next Steps After Testing

After all tests pass:
1. ✅ Deploy backend to production
2. ✅ Deploy frontend to production
3. ✅ Update environment variables
4. ✅ Test with production URLs
5. ✅ Set up monitoring and logging

---

**Great job! Your E-Commerce API is working perfectly! 🎉**
