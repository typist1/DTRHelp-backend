const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  dataId: { type: String, required: true, unique: true },
  summary: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Analysis', analysisSchema);
