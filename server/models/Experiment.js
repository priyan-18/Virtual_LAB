const mongoose = require('mongoose');

const ExperimentSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  studentName: { type: String, default: 'Anonymous' },
  chemicals: [{ type: String }],
  reactionResult: { type: mongoose.Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now },
  notes: { type: String },
  rating: { type: Number, min: 1, max: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Experiment', ExperimentSchema);
