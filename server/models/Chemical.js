const mongoose = require('mongoose');

const ChemicalSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  formula: { type: String, required: true },
  color: { type: String, required: true },
  state: { type: String, enum: ['liquid', 'solid', 'gas', 'aqueous'], required: true },
  hazard: { type: String, enum: ['safe', 'flammable', 'corrosive', 'toxic', 'oxidizer'], default: 'safe' },
  description: { type: String },
  molarMass: { type: Number },
  pH: { type: Number },
  category: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Chemical', ChemicalSchema);
