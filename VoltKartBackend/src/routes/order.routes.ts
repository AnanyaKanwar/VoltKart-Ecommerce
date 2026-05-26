const express = require('express');
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

const router = express.Router();

/**
 * Protected User Routes
 */
router.post('/', authMiddleware, (req, res, next) => orderController.createOrder(req, res, next));
router.get('/', authMiddleware, (req, res, next) => orderController.getUserOrders(req, res, next));
router.get('/:id', authMiddleware, (req, res, next) => orderController.getOrderById(req, res, next));
router.put('/:id/cancel', authMiddleware, (req, res, next) => orderController.cancelOrder(req, res, next));

/**
 * Admin Routes
 */
router.put('/:id/status', authMiddleware, adminMiddleware, (req, res, next) => orderController.updateOrderStatus(req, res, next));

module.exports = router;
