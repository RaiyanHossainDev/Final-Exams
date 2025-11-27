const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true
    },
    productName: {
        type: String,
        required: true
    },
    productPrice: {
        type: Number,
        required: true
    },
    productDate: {
        type: Date,
        required: true,
    }
});

module.exports = mongoose.model('sales', salesSchema);