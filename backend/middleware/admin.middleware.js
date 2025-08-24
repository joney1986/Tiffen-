const User = require('../models/user.model');

const adminMiddleware = async (req, res, next) => {
    try {
        // We assume that the authMiddleware has already run and attached the user object to the request.
        const userId = req.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(401).json({ message: 'User not found.' });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied. You do not have admin privileges.' });
        }

        // If the user is an admin, proceed to the next middleware or route handler.
        next();
    } catch (error) {
        res.status(500).json({ message: 'Server error during admin verification.', error: error.message });
    }
};

module.exports = adminMiddleware;
