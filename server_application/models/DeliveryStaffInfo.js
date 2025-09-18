// server_application/models/DeliveryStaffInfo.js
const mongoose = require('mongoose');

const dsSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  email: String
  // add delivery-staff-specific fields here (e.g., vehicle, shift)
}, { collection: 'deliverystaff_info' });

module.exports = mongoose.model('DeliveryStaffInfo', dsSchema);
