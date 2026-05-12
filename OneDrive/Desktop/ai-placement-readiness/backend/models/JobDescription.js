const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  requiredSkills: [String],
  description: String,
  experienceYears: Number,
  location: String
});

module.exports = mongoose.model('JobDescription', jobSchema);