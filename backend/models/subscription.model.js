const mongoose = require('mongoose');
const { Schema } = mongoose;

const subscriptionSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    planType: {
        type: String,
        required: true,
        enum: ['weekly', 'monthly'],
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: ['active', 'paused', 'expired', 'cancelled'],
        default: 'active',
    },
    // To store a user's default meal preference for their subscription
    defaultThali: {
        type: [{
            item: { type: Schema.Types.ObjectId, ref: 'MenuItem' },
            quantity: Number,
        }],
        default: [],
    },
    // To track pause periods
    pauseHistory: [{
        pauseDate: Date,
        resumeDate: Date,
    }]
}, {
    timestamps: true,
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

module.exports = Subscription;
