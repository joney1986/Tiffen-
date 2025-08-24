const Order = require('../models/order.model');
const MenuItem = require('../models/menuItem.model');
const mongoose = require('mongoose');

// --- Create a new Order ---
exports.createOrder = async (req, res) => {
    try {
        const { items, deliverySlot, paymentMethod } = req.body;
        const userId = req.user.id; // Comes from the authMiddleware

        // 1. Validate input
        if (!items || items.length === 0 || !deliverySlot || !paymentMethod) {
            return res.status(400).json({ message: "Missing required order information." });
        }

        // 2. Calculate total price securely on the server
        let totalPrice = 0;
        const itemIds = items.map(item => item.item);
        const menuItemsFromDB = await MenuItem.find({ '_id': { $in: itemIds } });

        // Create a map for quick price lookup
        const priceMap = new Map(menuItemsFromDB.map(item => [item._id.toString(), item.price]));

        for (const orderItem of items) {
            const price = priceMap.get(orderItem.item);
            if (price == null) {
                return res.status(400).json({ message: `Invalid item ID found in order: ${orderItem.item}` });
            }
            totalPrice += price * (orderItem.quantity || 1);
        }

        // 3. Create the new order object
        const newOrder = new Order({
            user: userId,
            items,
            totalPrice,
            deliveryDate: new Date(), // Assuming same-day delivery
            deliverySlot,
            paymentMethod,
            status: 'Confirmed', // Or 'Pending' if admin approval is needed
            paymentStatus: paymentMethod === 'UPI' ? 'Completed' : 'Pending',
        });

        // 4. Save the order to the database
        const savedOrder = await newOrder.save();

        // 5. Respond with the created order
        res.status(201).json({ message: "Order placed successfully!", order: savedOrder });

    } catch (error) {
        res.status(500).json({ message: "Server error while placing order.", error: error.message });
    }
};


// --- Get Order History for the logged-in user ---
exports.getOrderHistory = async (req, res) => {
    try {
        const userId = req.user.id; // Comes from the authMiddleware

        const orders = await Order.find({ user: userId })
            .sort({ createdAt: -1 }) // Most recent orders first
            .populate('items.item', 'name price category'); // Populate item details

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({ message: "Server error while fetching order history.", error: error.message });
    }
};
