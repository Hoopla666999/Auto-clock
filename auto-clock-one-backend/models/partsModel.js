const mongoose = require('mongoose');

const partsSchema = new mongoose.Schema({
  name: String,
  sku: String,
  quantity: Number,
});

module.exports = mongoose.model('Part', partsSchema);
