const express = require('express');
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

const router = express.Router();

/**
 * Public Routes
 */
router.get('/', (req, res, next) => productController.getAllProducts(req, res, next));
router.get('/featured', (req, res, next) => productController.getFeaturedProducts(req, res, next));
router.get('/category/:categoryId', (req, res, next) => productController.getProductsByCategory(req, res, next));
router.get('/:id', (req, res, next) => productController.getProductById(req, res, next));

/**
 * Admin Routes
 */
router.post('/', authMiddleware, adminMiddleware, (req, res, next) => productController.createProduct(req, res, next));
router.put('/:id', authMiddleware, adminMiddleware, (req, res, next) => productController.updateProduct(req, res, next));
router.delete('/:id', authMiddleware, adminMiddleware, (req, res, next) => productController.deleteProduct(req, res, next));

module.exports = router;
