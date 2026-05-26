const express = require('express');
const cartController = require('../controllers/cart.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

/**
 * Protected Cart Routes - All require authentication
 */

// Get user's cart
router.get('/', authMiddleware, (req, res, next) => cartController.getCart(req, res, next));

// Add item to cart
router.post('/add', authMiddleware, (req, res, next) => cartController.addToCart(req, res, next));

// Update item quantity in cart
router.put('/update/:productId', authMiddleware, (req, res, next) => cartController.updateCartItem(req, res, next));

// Remove item from cart
router.delete('/remove/:productId', authMiddleware, (req, res, next) => cartController.removeFromCart(req, res, next));

// Clear entire cart
router.delete('/clear', authMiddleware, (req, res, next) => cartController.clearCart(req, res, next));

module.exports = router;
