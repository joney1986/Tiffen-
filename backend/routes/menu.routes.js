const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');

// @route   GET api/menu/today
// @desc    Get the menu for the current day
// @access  Public
router.get('/today', menuController.getTodaysMenu);

module.exports = router;
