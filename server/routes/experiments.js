const express = require('express');
const router = express.Router();
let Experiment;
try { Experiment = require('../models/Experiment'); } catch(e) {}

const inMemoryLog = [];

// POST - log an experiment
router.post('/', async (req, res) => {
  try {
    const data = { ...req.body, timestamp: new Date() };
    if (Experiment) {
      const exp = await Experiment.create(data);
      return res.status(201).json({ success: true, data: exp });
    }
    inMemoryLog.push({ _id: Date.now().toString(), ...data });
    res.status(201).json({ success: true, data: data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET - experiment history
router.get('/', async (req, res) => {
  try {
    const { sessionId } = req.query;
    if (Experiment) {
      const query = sessionId ? { sessionId } : {};
      const exps = await Experiment.find(query).sort({ createdAt: -1 }).limit(50);
      return res.json({ success: true, data: exps });
    }
    const filtered = sessionId ? inMemoryLog.filter(e => e.sessionId === sessionId) : inMemoryLog;
    res.json({ success: true, data: filtered.slice(-50).reverse() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET stats
router.get('/stats', async (req, res) => {
  try {
    const total = Experiment ? await Experiment.countDocuments() : inMemoryLog.length;
    res.json({ success: true, data: { totalExperiments: total } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
