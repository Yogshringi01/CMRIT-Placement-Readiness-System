const express = require('express');
const router = express.Router();
const JobDescription = require('../models/JobDescription');

router.get('/', async (req, res) => {
  try {
    const roles = await JobDescription.distinct('title');
    res.json({ roles });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;