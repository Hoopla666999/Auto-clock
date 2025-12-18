const mongoose = require('mongoose');

const emergencyJobSchema = new mongoose.Schema({
  title: String,
  priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('EmergencyJob', emergencyJobSchema);
