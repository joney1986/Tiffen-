const mongoose = require('mongoose');
const { Schema } = mongoose;

const orderSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    // The specific items chosen by the user for their thali
    items: [{
        item: {
            type: Schema.Types.ObjectId,
            ref: 'MenuItem',
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            default: 1,
        }
    }],
    totalPrice: {
        type: Number,
        required: true,
    },
    deliveryDate: {
        type: Date,
        required: true,
    },
    deliverySlot: {
        type: String,
        required: true,
        enum: ['2 PM - 3 PM', '8 PM - 9 PM'], // As per final requirement
    },
    status: {
        type: String,
        required: true,
        enum: ['Pending', 'Confirmed', 'Out for Delivery', 'Delivered', 'Cancelled'],
        default: 'Pending',
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ['COD', 'UPI'],
    },
    paymentStatus: {
        type: String,
        required: true,
        enum: ['Pending', 'Completed'],
        default: 'Pending',
    },
    // To link an order to a subscription if it's part of one
    subscription: {
        type: Schema.Types.ObjectId,
        ref: 'Subscription',
        default: null,
    }
}, {
    timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
