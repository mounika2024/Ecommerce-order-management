const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const contactRoutes = require('./routes/contact');
const { errorHandler } = require('./middleware/auth');
const sequelize = require('./config/database');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-API-Token']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL Connection and Database Initialization
sequelize.authenticate()
  .then(() => {
    console.log('✅ MySQL Connected Successfully');
    return sequelize.sync({ alter: false });
  })
  .then(() => {
    console.log('✅ Database Models Synchronized');
  })
  .catch((error) => {
    console.error('❌ Database Connection Error:', error.message);
    process.exit(1);
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact', contactRoutes);

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'E-Commerce Order Management API is running',
    timestamp: new Date().toISOString()
  });
});

// Documentation Route
app.get('/api/docs', (req, res) => {
  res.json({
    message: 'E-Commerce Order Management System API',
    version: '1.0.0',
    baseUrl: process.env.API_BASE_URL || 'http://localhost:5000',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/profile',
        updateProfile: 'PUT /api/auth/profile',
        getAPIToken: 'GET /api/auth/api-token',
        regenerateAPIToken: 'POST /api/auth/regenerate-api-token'
      },
      orders: {
        createOrder: 'POST /api/orders/create',
        listOrders: 'GET /api/orders/list',
        getOrderById: 'GET /api/orders/:orderId',
        updateOrderStatus: 'PUT /api/orders/:orderId/status',
        cancelOrder: 'POST /api/orders/:orderId/cancel',
        getAllOrders_ADMIN: 'GET /api/orders/admin/all',
        updatePaymentStatus_ADMIN: 'PUT /api/orders/admin/:orderId/payment-status'
      },
      authentication: {
        jwt: 'Authorization: Bearer <jwtToken>',
        apiToken: 'X-API-Token: <apiToken> (or api_token=<apiToken> as query param)'
      }
    }
  });
});

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});

// Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 E-Commerce Order Management API running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api/docs`);
  console.log(`💚 Health Check: http://localhost:${PORT}/api/health\n`);
});

module.exports = app;
