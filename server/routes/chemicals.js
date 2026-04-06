const express = require('express');
const router = express.Router();
const { chemicals } = require('../data/chemicalData');
let Chemical;
try { Chemical = require('../models/Chemical'); } catch(e) {}

// GET all chemicals
router.get('/', async (req, res) => {
  try {
    if (Chemical) {
      const chems = await Chemical.find().sort({ category: 1, name: 1 });
      if (chems.length > 0) return res.json({ success: true, data: chems });
    }
    res.json({ success: true, data: chemicals });
  } catch (err) {
    res.json({ success: true, data: chemicals });
  }
});

// GET single chemical
router.get('/:id', async (req, res) => {
  try {
    const chem = chemicals.find(c => c.id === req.params.id);
    if (!chem) return res.status(404).json({ success: false, message: 'Chemical not found' });
    res.json({ success: true, data: chem });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
