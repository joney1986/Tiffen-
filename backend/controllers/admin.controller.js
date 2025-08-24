const DailyMenu = require('../models/dailyMenu.model');
const MenuItem = require('../models/menuItem.model');
const Order = require('../models/order.model');
const User = require('../models/user.model');

// --- Menu Management ---

// To create a new food item (e.g., a new sabji)
exports.addMenuItem = async (req, res) => {
    try {
        const { name, description, category, price, isSpecial } = req.body;
        const newMenuItem = new MenuItem({ name, description, category, price, isSpecial });
        await newMenuItem.save();
        res.status(201).json({ message: 'Menu item added successfully', menuItem: newMenuItem });
    } catch (error) {
        res.status(500).json({ message: 'Error adding menu item', error: error.message });
    }
};

exports.getAllMenuItems = async (req, res) => {
    try {
        const menuItems = await MenuItem.find({});
        res.status(200).json(menuItems);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching menu items', error: error.message });
    }
};

exports.createOrUpdateDailyMenu = async (req, res) => {
    try {
        const { date, basePrice, options } = req.body; // options: { daal: [id1, id2], sabji: [id3, id4], ... }
        const menuDate = new Date(date);
        menuDate.setHours(0, 0, 0, 0);

        const dailyMenu = await DailyMenu.findOneAndUpdate(
            { date: menuDate },
            { date: menuDate, basePrice, options },
            { new: true, upsert: true, runValidators: true }
        );
        res.status(200).json({ message: 'Daily menu saved successfully', menu: dailyMenu });
    } catch (error) {
        res.status(500).json({ message: 'Error saving daily menu', error: error.message });
    }
};


// --- Order Management ---

exports.getAllOrders = async (req, res) => {
    try {
        // Optional: Filter by date ?date=YYYY-MM-DD
        const filter = {};
        if (req.query.date) {
            const queryDate = new Date(req.query.date);
            const nextDay = new Date(req.query.date);
            nextDay.setDate(queryDate.getDate() + 1);
            filter.createdAt = { $gte: queryDate, $lt: nextDay };
        }
        const orders = await Order.find(filter).populate('user', 'name email').sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;
        const updatedOrder = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
        if (!updatedOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(200).json({ message: 'Order status updated', order: updatedOrder });
    } catch (error) {
        res.status(500).json({ message: 'Error updating order status', error: error.message });
    }
};


// --- User Management ---

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, '-password').populate('subscription'); // Exclude password
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
};
