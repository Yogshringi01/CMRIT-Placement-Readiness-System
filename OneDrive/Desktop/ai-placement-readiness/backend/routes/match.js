const express = require('express');
const router = express.Router();
const JobDescription = require('../models/JobDescription');

router.post('/', async (req, res) => {
  const { skills, selectedRoles } = req.body;  // selectedRoles is optional array

  if (!skills || !Array.isArray(skills)) {
    return res.status(400).json({ error: 'Skills array required' });
  }

  try {
    let query = {};
    if (selectedRoles && selectedRoles.length > 0) {
      query = { title: { $in: selectedRoles } };
    }
    const allJDs = await JobDescription.find(query);

    const results = allJDs.map(jd => {
      const required = jd.requiredSkills.map(s => s.toLowerCase());
      const studentSkillsLower = skills.map(s => s.toLowerCase());

      const matched = required.filter(skill => studentSkillsLower.includes(skill));
      const missing = required.filter(skill => !studentSkillsLower.includes(skill));
      const matchPercent = required.length === 0 ? 0 : (matched.length / required.length) * 100;

      return {
        jobId: jd._id,
        title: jd.title,
        company: jd.company,
        requiredSkills: jd.requiredSkills,
        matchedSkills: matched,
        missingSkills: missing,
        matchPercentage: Math.round(matchPercent),
        experienceYears: jd.experienceYears,
        location: jd.location
      };
    });

    results.sort((a, b) => b.matchPercentage - a.matchPercentage);
    res.json({ matches: results });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;