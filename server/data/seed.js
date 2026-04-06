const Chemical = require('../models/Chemical');
const Reaction = require('../models/Reaction');
const { chemicals, reactions } = require('./chemicalData');

let seeded = false;

module.exports = async function seed() {
  if (seeded) return;
  try {
    const chemCount = await Chemical.countDocuments();
    if (chemCount === 0) {
      await Chemical.insertMany(chemicals);
      console.log(`✅ Seeded ${chemicals.length} chemicals`);
    }
    const rxnCount = await Reaction.countDocuments();
    if (rxnCount === 0) {
      await Reaction.insertMany(reactions);
      console.log(`✅ Seeded ${reactions.length} reactions`);
    }
    seeded = true;
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};
