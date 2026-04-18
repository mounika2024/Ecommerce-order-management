const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticateJWT, authenticateAPIToken, checkAdmin } = require('../middleware/auth');

// Middleware: Can use either JWT or API Token
const authenticate = (req, res, next) => {
  const hasAPIToken = req.headers['x-api-token'] || req.query.api_token;
  
  if (hasAPIToken) {
    authenticateAPIToken(req, res, next);
  } else {
    authenticateJWT(req, res, next);
  }
};

// User routes
router.post('/create', authenticate, orderController.createOrder);
router.get('/list', authenticate, orderController.getOrders);
router.get('/:orderId', authenticate, orderController.getOrderById);
router.put('/:orderId/status', authenticate, orderController.updateOrderStatus);
router.post('/:orderId/cancel', authenticate, orderController.cancelOrder);

// Admin routes
router.get('/admin/all', authenticate, checkAdmin, orderController.getAllOrders);
router.put('/admin/:orderId/payment-status', authenticate, checkAdmin, orderController.updatePaymentStatus);

module.exports = router;
