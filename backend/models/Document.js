const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String, required: true },
  fileUrl: { type: String, required: true },
  uploadDate: { type: Date, default: Date.now },
  extractedText: { type: String, default: '' },
  analysisId: { type: mongoose.Schema.Types.ObjectId, ref: 'Analysis' },
});

module.exports = mongoose.model('Document', documentSchema);
