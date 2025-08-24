const Subscription = require('../models/subscription.model');
const User = require('../models/user.model');

// --- Create a new Subscription ---
exports.createSubscription = async (req, res) => {
    try {
        const { planType } = req.body; // 'weekly' or 'monthly'
        const userId = req.user.id;

        if (!['weekly', 'monthly'].includes(planType)) {
            return res.status(400).json({ message: 'Invalid plan type specified.' });
        }

        // Check if user already has an active subscription
        const existingSubscription = await Subscription.findOne({ user: userId, status: 'active' });
        if (existingSubscription) {
            return res.status(400).json({ message: 'You already have an active subscription.' });
        }

        const startDate = new Date();
        const endDate = new Date();
        if (planType === 'weekly') {
            endDate.setDate(startDate.getDate() + 7);
        } else { // monthly
            endDate.setMonth(startDate.getMonth() + 1);
        }

        const newSubscription = new Subscription({
            user: userId,
            planType,
            startDate,
            endDate,
            status: 'active',
        });

        const savedSubscription = await newSubscription.save();
        res.status(201).json({ message: `Your ${planType} subscription has started!`, subscription: savedSubscription });

    } catch (error) {
        res.status(500).json({ message: "Server error while creating subscription.", error: error.message });
    }
};

// --- Get the user's subscription ---
exports.getMySubscription = async (req, res) => {
    try {
        const userId = req.user.id;
        const subscription = await Subscription.findOne({ user: userId }).sort({ createdAt: -1 });

        if (!subscription) {
            return res.status(404).json({ message: "You do not have any subscription." });
        }

        res.status(200).json(subscription);
    } catch (error) {
        res.status(500).json({ message: "Server error while fetching subscription.", error: error.message });
    }
};

// --- Pause a Subscription ---
exports.pauseSubscription = async (req, res) => {
    try {
        const userId = req.user.id;
        const subscription = await Subscription.findOne({ user: userId, status: 'active' });

        if (!subscription) {
            return res.status(404).json({ message: "No active subscription found to pause." });
        }

        // Here you would add the 6-hour rule logic. For now, we'll just pause it.
        // e.g., check if new Date() is at least 6 hours before the next delivery.

        subscription.status = 'paused';
        // You might want to log the pause date to correctly calculate the new end date upon resuming.
        subscription.pauseHistory.push({ pauseDate: new Date() });
        await subscription.save();

        res.status(200).json({ message: "Your subscription has been paused.", subscription });

    } catch (error) {
        res.status(500).json({ message: "Server error while pausing subscription.", error: error.message });
    }
};

// --- Resume a Subscription ---
exports.resumeSubscription = async (req, res) => {
    try {
        const userId = req.user.id;
        const subscription = await Subscription.findOne({ user: userId, status: 'paused' });

        if (!subscription) {
            return res.status(404).json({ message: "No paused subscription found to resume." });
        }

        // Adjust endDate based on pause duration
        const lastPause = subscription.pauseHistory[subscription.pauseHistory.length - 1];
        if (lastPause && !lastPause.resumeDate) {
            lastPause.resumeDate = new Date();
            const pauseDuration = lastPause.resumeDate.getTime() - lastPause.pauseDate.getTime();
            const newEndDate = new Date(subscription.endDate.getTime() + pauseDuration);
            subscription.endDate = newEndDate;
        }

        subscription.status = 'active';
        await subscription.save();

        res.status(200).json({ message: "Your subscription has been resumed.", subscription });

    } catch (error) {
        res.status(500).json({ message: "Server error while resuming subscription.", error: error.message });
    }
};
