const express = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

/**
 * Public Routes
 */
router.post('/register', (req, res, next) => authController.register(req, res, next));
router.post('/login', (req, res, next) => authController.login(req, res, next));

/**
 * Protected Routes
 */
router.get('/profile', authMiddleware, (req, res, next) => authController.getProfile(req, res, next));
router.post('/logout', authMiddleware, (req, res, next) => authController.logout(req, res, next));

module.exports = router;
