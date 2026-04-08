const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    bus: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'buses',
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users', // ✅ FIXED (lowercase)
        required: true,
    },
    seats: {
        type: [Number],
        required: true,
    },
    transactionId: {
        type: String,
        required: true,
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model("bookings", bookingSchema);