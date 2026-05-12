const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');

// List of common irrelevant answer patterns (song lyrics, random text, etc.)
const irrelevantPatterns = [
  /lorem ipsum/i, /abcdef/i, /qwerty/i, /asdf/i, /zxcv/i,
  /na na na/i, /la la la/i, /hey hey hey/i, /oh oh oh/i,
  /song/i, /lyrics/i, /melody/i, /chorus/i, /verse/i,
  /random/i, /gibberish/i, /nonsense/i, /nothing/i,
  /test test/i, /hello hello/i, /type your answer/i
];

// Common technical keywords for each skill (if needed, but we'll rely on ideal answer)
// But we add a basic technical relevance check
const technicalKeywords = [
  'function', 'variable', 'component', 'state', 'props', 'jsx', 'dom', 'api',
  'database', 'query', 'algorithm', 'data structure', 'array', 'object',
  'class', 'inheritance', 'polymorphism', 'encapsulation', 'abstraction',
  'http', 'rest', 'endpoint', 'server', 'client', 'browser', 'javascript',
  'python', 'java', 'sql', 'react', 'node', 'express', 'mongodb', 'css', 'html'
];

function detectIrrelevant(answer) {
  if (answer.length < 10) return true; // too short
  let irrelevantScore = 0;
  for (const pattern of irrelevantPatterns) {
    if (pattern.test(answer)) {
      irrelevantScore += 2;
    }
  }
  // Count technical keywords
  let techKeywordCount = 0;
  for (const kw of technicalKeywords) {
    if (answer.toLowerCase().includes(kw)) techKeywordCount++;
  }
  // If very few technical keywords and answer is long, likely irrelevant
  if (answer.length > 50 && techKeywordCount < 2) irrelevantScore += 3;
  if (techKeywordCount === 0) irrelevantScore += 5;
  return irrelevantScore >= 4; // threshold for irrelevant
}

// Extract important keywords from ideal answer (filter common words)
function extractKeywords(text) {
  const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'to', 'of', 'for', 'with', 'by', 'on', 'at', 'in', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'this', 'that', 'these', 'those', 'it', 'they', 'we', 'you', 'he', 'she', 'it', 'them', 'us', 'from', 'about', 'than', 'then', 'now', 'so', 'such', 'only', 'very', 'just', 'but', 'not', 'no', 'yes', 'some', 'any', 'many', 'more', 'most', 'like', 'into', 'through', 'during', 'without', 'after', 'before', 'above', 'below', 'between', 'under', 'over', 'again', 'further', 'then', 'once', 'here', 'there', 'all', 'each', 'few', 'other', 'such', 'than', 'also', 'until', 'while', 'when', 'where', 'how', 'why', 'what', 'which', 'who', 'whom', 'whose', 'own', 'same', 'so', 'than', 'that', 'then', 'these', 'those', 'though', 'through', 'throughout', 'to', 'too', 'toward', 'under', 'until', 'up', 'upon', 'use', 'used', 'using', 'various', 'very', 'via', 'vs', 'was', 'way', 'we', 'well', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'whose', 'why', 'will', 'with', 'within', 'without', 'would', 'yes', 'yet', 'you', 'your', 'yours', 'yourself', 'yourselves', 'he', 'him', 'his', 'she', 'her', 'hers', 'it', 'its', 'they', 'them', 'their', 'theirs', 'we', 'us', 'our', 'ours', 'you', 'your', 'yours'];

  const words = text.toLowerCase().split(/\s+/);
  const unique = new Set();
  for (const w of words) {
    if (w.length > 3 && !stopWords.includes(w) && !/^\d+$/.test(w)) {
      unique.add(w);
    }
  }
  return Array.from(unique);
}

router.post('/', async (req, res) => {
  const { questionId, userAnswer } = req.body;
  if (!questionId) return res.status(400).json({ error: 'Missing questionId' });

  try {
    const question = await Quiz.findById(questionId);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    let answer = (userAnswer || '').trim();
    
    // Check for irrelevant answer
    const isIrrelevant = detectIrrelevant(answer);
    if (isIrrelevant) {
      return res.json({
        questionId,
        score: 0,
        feedback: "❌ Your answer does not appear to be a serious attempt. Please provide a relevant technical answer."
      });
    }
    
    const ideal = question.idealAnswer || '';
    if (!ideal) {
      return res.json({
        questionId,
        score: 0,
        feedback: "No ideal answer available for this question. Please contact administrator."
      });
    }
    
    // Extract keywords from ideal answer
    const requiredKeywords = extractKeywords(ideal);
    if (requiredKeywords.length === 0) {
      // Fallback to simple length check (but still strict)
      let score = 0;
      if (answer.length > 100) score = 5;
      else if (answer.length > 50) score = 3;
      else if (answer.length > 20) score = 1;
      else score = 0;
      return res.json({
        questionId,
        score,
        feedback: "Partial evaluation (ideal answer undefined). Please try to answer thoroughly."
      });
    }
    
    // Check which keywords are present
    const lowerAnswer = answer.toLowerCase();
    const matched = [];
    const missing = [];
    for (const kw of requiredKeywords) {
      if (lowerAnswer.includes(kw)) {
        matched.push(kw);
      } else {
        missing.push(kw);
      }
    }
    
    // Calculate base score (0-10) based on keyword match percentage
    let score = Math.floor((matched.length / requiredKeywords.length) * 10);
    
    // Bonuses for thoroughness (only if already decent)
    if (score >= 5) {
      if (answer.length > 150) score = Math.min(10, score + 1);
      if (answer.length > 300) score = Math.min(10, score + 1);
      if (matched.length === requiredKeywords.length) score = Math.min(10, score + 1);
    }
    
    // Penalize if answer is extremely short but not irrelevant
    if (answer.length < 30 && score > 3) score = Math.max(3, score - 2);
    
    // Generate detailed feedback
    let feedback = '';
    if (score === 0) {
      feedback = `❌ Your answer missed all key concepts. Required: ${requiredKeywords.slice(0, 5).join(', ')}...`;
    } else if (score <= 3) {
      feedback = `⚠️ Very incomplete. You covered ${matched.length}/${requiredKeywords.length} key concepts. Missing: ${missing.slice(0, 4).join(', ')}. Review the topic thoroughly.`;
    } else if (score <= 5) {
      feedback = `📝 Partially correct. You covered ${matched.length}/${requiredKeywords.length} concepts. Missing: ${missing.slice(0, 3).join(', ')}. Add more details.`;
    } else if (score <= 7) {
      feedback = `👍 Good answer! You covered ${matched.length}/${requiredKeywords.length} key points. Add more depth for a higher score.`;
    } else if (score <= 9) {
      feedback = `🎉 Very good! You covered almost all key concepts. Well explained.`;
    } else {
      feedback = `🏆 Excellent! Comprehensive answer covering all key concepts. Great job!`;
    }
    
    res.json({ questionId, score, feedback });
  } catch (error) {
    console.error(error);
    res.json({ questionId, score: 0, feedback: "Error evaluating answer. Please try again." });
  }
});

module.exports = router;