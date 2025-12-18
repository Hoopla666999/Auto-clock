const mongoose = require('mongoose');

const shiftSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  start: Date,
  end: Date,
  notes: String,
});

module.exports = mongoose.model('Shift', shiftSchema);
