const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  company: { type: String, required: true },
  skill: { type: String, required: true },
  type: { type: String, default: 'text' },
  question: { type: String, required: true },
  idealAnswer: { type: String, default: '' },   // ⬅️ THIS FIELD WAS MISSING
  options: [String],
  correct: String,
  explanation: String,
  difficulty: String,
  codePrompt: Boolean,
  testCases: Array
});

module.exports = mongoose.model('Quiz', quizSchema);