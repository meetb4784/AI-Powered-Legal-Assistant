const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true },
  summary: String,
  clauses: [String],
  risks: [String],
  recommendations: [String],
  simplifiedExplanation: String,
  hindiExplanation: String,
  hinglishExplanation: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Analysis', analysisSchema);
