const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/auth.middleware');

// All routes in this file are protected and require a valid token.
// The authMiddleware will run before any of the controller functions.

// @route   POST api/orders
// @desc    Create a new order
// @access  Private
router.post('/', authMiddleware, orderController.createOrder);

// @route   GET api/orders/my-history
// @desc    Get order history for the logged-in user
// @access  Private
router.get('/my-history', authMiddleware, orderController.getOrderHistory);

module.exports = router;
