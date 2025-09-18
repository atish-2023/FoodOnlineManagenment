// server_application/models/CustomerInfo.js
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: String,
    email: String
    // add customer-specific fields here
}, { collection: 'customer_info' });

module.exports = mongoose.model('CustomerInfo', customerSchema);
