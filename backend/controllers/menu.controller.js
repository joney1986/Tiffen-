const DailyMenu = require('../models/dailyMenu.model');

// --- Get Today's Menu ---
exports.getTodaysMenu = async (req, res) => {
    try {
        // 1. Get today's date at the start of the day (midnight)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // 2. Find the menu for today's date
        // We use .populate() to replace the MenuItem IDs with the actual item details
        const menu = await DailyMenu.findOne({ date: today })
            .populate('options.daal')
            .populate('options.sabji')
            .populate('options.rice')
            .populate('options.roti')
            .populate('options.other');

        // 3. If no menu is set for today
        if (!menu) {
            return res.status(404).json({ message: "Sorry, the menu for today has not been set yet." });
        }

        // 4. Respond with the menu
        res.status(200).json(menu);

    } catch (error) {
        res.status(500).json({ message: "Server error while fetching the menu.", error: error.message });
    }
};
