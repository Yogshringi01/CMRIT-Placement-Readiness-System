const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');

// GET /api/quiz?company=...&skill=...&limit=...
router.get('/', async (req, res) => {
  const { company, skill, limit = 5 } = req.query;
  try {
    let questions = [];

    // 1. Try company + skill specific match
    if (company && skill) {
      questions = await Quiz.aggregate([
        { 
          $match: { 
            company: { $regex: new RegExp(`^${company}$`, 'i') }, 
            skill: { $regex: new RegExp(`^${skill}$`, 'i') } 
          } 
        },
        { $sample: { size: parseInt(limit) } }
      ]);
    }

    // 2. If none found, fallback to same skill (any company)
    if (questions.length === 0 && skill) {
      questions = await Quiz.aggregate([
        { $match: { skill: { $regex: new RegExp(`^${skill}$`, 'i') } } },
        { $sample: { size: parseInt(limit) } }
      ]);
    }

    // 3. No further fallback (no random questions)
    const sanitized = questions.map(q => ({
      _id: q._id,
      company: q.company,
      skill: q.skill,
      type: q.type,
      question: q.question,
      options: q.options || []
    }));
    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/quiz/submit – unchanged
router.post('/submit', async (req, res) => {
  const { answers } = req.body;
  try {
    const results = [];
    for (const ans of answers) {
      const question = await Quiz.findById(ans.questionId);
      let isCorrect = false;
      if (question.type === 'mcq' && question.correct) {
        isCorrect = (question.correct.toLowerCase() === ans.answer?.toLowerCase());
      } else {
        isCorrect = null;
      }
      results.push({
        questionId: ans.questionId,
        isCorrect,
        correctAnswer: question.correct || '(open‑ended)',
        explanation: question.explanation || ''
      });
    }
    const score = results.filter(r => r.isCorrect === true).length;
    res.json({ score, total: results.length, results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;