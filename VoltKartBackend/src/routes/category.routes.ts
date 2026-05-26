const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');
const categoryController = require('../controllers/category.controller');

const router = express.Router();

/**
 * Public Routes - Category read operations
 */

// Get all categories
router.get('/', (req, res, next) => categoryController.getAllCategories(req, res, next));

// Get category by ID
router.get('/:id', (req, res, next) => categoryController.getCategoryById(req, res, next));

/**
 * Admin Protected Routes - Category write operations
 */

// Create category (admin only)
router.post('/', authMiddleware, adminMiddleware, (req, res, next) => categoryController.createCategory(req, res, next));

// Update category (admin only)
router.put('/:id', authMiddleware, adminMiddleware, (req, res, next) => categoryController.updateCategory(req, res, next));

// Delete category (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, (req, res, next) => categoryController.deleteCategory(req, res, next));

module.exports = router;
