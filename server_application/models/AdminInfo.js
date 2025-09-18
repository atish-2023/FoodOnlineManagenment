// server_application/models/AdminInfo.js
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  email: String
  // add admin-specific fields here
}, { collection: 'admin_info' });

module.exports = mongoose.model('AdminInfo', adminSchema);
