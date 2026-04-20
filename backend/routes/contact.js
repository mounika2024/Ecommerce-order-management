const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// Public routes
router.post('/submit', contactController.submitContact);

// Admin routes (require authentication and admin role) - Temporarily disabled
// router.get('/', authenticateJWT, isAdmin, contactController.getAllContacts);
// router.get('/:id', authenticateJWT, isAdmin, contactController.getContactById);
// router.put('/:id/status', authenticateJWT, isAdmin, contactController.updateContactStatus);
// router.delete('/:id', authenticateJWT, isAdmin, contactController.deleteContact);

module.exports = router;