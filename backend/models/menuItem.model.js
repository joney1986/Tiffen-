const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    category: {
        type: String,
        required: true,
        enum: ['Daal', 'Sabji', 'Rice', 'Roti', 'Other'],
    },
    // Price for a la carte or if this item is an add-on
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    isSpecial: {
        type: Boolean,
        default: false,
    }
}, {
    timestamps: true,
});

const MenuItem = mongoose.model('MenuItem', menuItemSchema);

module.exports = MenuItem;
