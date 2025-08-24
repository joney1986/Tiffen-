const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

// Apply auth and admin middleware to all routes in this file
router.use(authMiddleware);
router.use(adminMiddleware);

// --- Menu Item Routes ---
// POST /api/admin/menu-items
router.post('/menu-items', adminController.addMenuItem);
// GET /api/admin/menu-items
router.get('/menu-items', adminController.getAllMenuItems);

// --- Daily Menu Routes ---
// POST /api/admin/daily-menu
router.post('/daily-menu', adminController.createOrUpdateDailyMenu);

// --- Order Routes ---
// GET /api/admin/orders
router.get('/orders', adminController.getAllOrders);
// PUT /api/admin/orders/:orderId/status
router.put('/orders/:orderId/status', adminController.updateOrderStatus);

// --- User Routes ---
// GET /api/admin/users
router.get('/users', adminController.getAllUsers);

module.exports = router;
