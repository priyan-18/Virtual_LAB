const express = require('express');
const router = express.Router();
const { reactions, chemicals } = require('../data/chemicalData');

function getReactionKey(ids) {
  return [...ids].sort().join('+');
}

// POST /api/reactions/mix — main reaction engine
router.post('/mix', async (req, res) => {
  try {
    const { chemicalIds } = req.body;
    if (!chemicalIds || chemicalIds.length < 2) {
      return res.status(400).json({ success: false, message: 'At least 2 chemicals required' });
    }

    const key = getReactionKey(chemicalIds);
    let reaction = reactions.find(r => getReactionKey(r.reactants) === key);

    if (!reaction) {
      // Try partial matches for 3+ chemicals
      for (let i = 0; i < chemicalIds.length; i++) {
        for (let j = i + 1; j < chemicalIds.length; j++) {
          const pairKey = getReactionKey([chemicalIds[i], chemicalIds[j]]);
          const found = reactions.find(r => getReactionKey(r.reactants) === pairKey);
          if (found) { reaction = found; break; }
        }
        if (reaction) break;
      }
    }

    const reactantDetails = chemicalIds.map(id => chemicals.find(c => c.id === id)).filter(Boolean);

    if (!reaction) {
      return res.json({
        success: true,
        data: {
          found: false,
          type: 'no-reaction',
          description: `No known reaction between ${reactantDetails.map(c => c.name).join(' and ')}. The chemicals remain separate.`,
          equation: 'No reaction',
          effects: { colorChange: '#cccccc' },
          reactants: reactantDetails,
          products: [],
          safetyWarning: null
        }
      });
    }

    res.json({
      success: true,
      data: {
        found: true,
        ...reaction,
        reactants: reactantDetails
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET all reactions
router.get('/', (req, res) => {
  res.json({ success: true, data: reactions, count: reactions.length });
});

module.exports = router;
