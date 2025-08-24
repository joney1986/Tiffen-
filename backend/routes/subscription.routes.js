const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscription.controller');
const authMiddleware = require('../middleware/auth.middleware');

// All routes in this file are protected and require a valid token.
router.use(authMiddleware);

// @route   POST api/subscriptions
// @desc    Create a new subscription
// @access  Private
router.post('/', subscriptionController.createSubscription);

// @route   GET api/subscriptions/my
// @desc    Get the current user's subscription
// @access  Private
router.get('/my', subscriptionController.getMySubscription);

// @route   PUT api/subscriptions/pause
// @desc    Pause the user's active subscription
// @access  Private
router.put('/pause', subscriptionController.pauseSubscription);

// @route   PUT api/subscriptions/resume
// @desc    Resume the user's paused subscription
// @access  Private
router.put('/resume', subscriptionController.resumeSubscription);

module.exports = router;
