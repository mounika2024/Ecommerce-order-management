const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateJWT, authenticateAPIToken } = require('../middleware/auth');

// Public routes
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);

// Protected routes (JWT)
router.get('/profile', authenticateJWT, authController.getUserProfile);
router.put('/profile', authenticateJWT, authController.updateUserProfile);
router.get('/api-token', authenticateJWT, authController.getAPIToken);
router.post('/regenerate-api-token', authenticateJWT, authController.regenerateAPIToken);

module.exports = router;
