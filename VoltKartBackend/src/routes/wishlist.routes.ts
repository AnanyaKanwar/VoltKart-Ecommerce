const express = require('express');
const wishlistController = require('../controllers/wishlist.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

/**
 * Protected Wishlist Routes - All require authentication
 */

// Get user's wishlist
router.get('/', authMiddleware, (req, res, next) => wishlistController.getWishlist(req, res, next));

// Add item to wishlist
router.post('/add', authMiddleware, (req, res, next) => wishlistController.addToWishlist(req, res, next));

// Remove item from wishlist
router.delete('/remove/:productId', authMiddleware, (req, res, next) => wishlistController.removeFromWishlist(req, res, next));

// Clear entire wishlist
router.delete('/clear', authMiddleware, (req, res, next) => wishlistController.clearWishlist(req, res, next));

// Check if product is in wishlist
router.get('/check/:productId', authMiddleware, (req, res, next) => wishlistController.isInWishlist(req, res, next));

module.exports = router;
