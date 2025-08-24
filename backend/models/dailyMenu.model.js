const mongoose = require('mongoose');
const { Schema } = mongoose;

const dailyMenuSchema = new Schema({
    // The date for which this menu is active
    date: {
        type: Date,
        required: true,
        unique: true,
        // Ensures the date is stored without time component for easy lookup
        set: (d) => d.setHours(0, 0, 0, 0),
    },
    // The base price for a standard thali on this day
    basePrice: {
        type: Number,
        required: true,
        min: 0,
    },
    // Available options for the day, referencing MenuItem documents
    options: {
        daal: [{
            type: Schema.Types.ObjectId,
            ref: 'MenuItem'
        }],
        sabji: [{
            type: Schema.Types.ObjectId,
            ref: 'MenuItem'
        }],
        rice: [{
            type: Schema.Types.ObjectId,
            ref: 'MenuItem'
        }],
        roti: [{
            type: Schema.Types.ObjectId,
            ref: 'MenuItem'
        }],
        // For other items like salad, papad etc.
        other: [{
            type: Schema.Types.ObjectId,
            ref: 'MenuItem'
        }]
    }
}, {
    timestamps: true,
});

const DailyMenu = mongoose.model('DailyMenu', dailyMenuSchema);

module.exports = DailyMenu;
