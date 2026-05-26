const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

/**
 * Protected User Routes - All require authentication
 */

// Get user profile
router.get('/profile', authMiddleware, (req, res) => {
  res.json({ success: true, message: 'Get user profile' });
});

// Update user profile
router.put('/profile', authMiddleware, (req, res) => {
  res.json({ success: true, message: 'Profile updated' });
});

// Change password
router.put('/password', authMiddleware, (req, res) => {
  res.json({ success: true, message: 'Password changed' });
});

// Delete account
router.delete('/account', authMiddleware, (req, res) => {
  res.json({ success: true, message: 'Account deleted' });
});

module.exports = router;
