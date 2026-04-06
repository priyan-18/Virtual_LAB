const mongoose = require('mongoose');

const ReactionSchema = new mongoose.Schema({
  reactants: [{ type: String, required: true }], // chemical ids sorted
  reactionKey: { type: String, required: true, unique: true },
  products: [{ name: String, formula: String, color: String, state: String }],
  type: {
    type: String,
    enum: ['acid-base', 'combustion', 'precipitation', 'redox', 'decomposition', 'synthesis', 'explosive', 'no-reaction'],
    required: true
  },
  description: { type: String, required: true },
  equation: { type: String },
  effects: {
    colorChange: String,
    gasProduced: Boolean,
    precipitate: Boolean,
    exothermic: Boolean,
    endothermic: Boolean,
    explosion: Boolean,
    glow: Boolean,
    smoke: Boolean,
    bubbles: Boolean,
    flame: Boolean
  },
  safetyWarning: { type: String },
  energyChange: { type: Number }, // kJ/mol
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'] }
}, { timestamps: true });

module.exports = mongoose.model('Reaction', ReactionSchema);
