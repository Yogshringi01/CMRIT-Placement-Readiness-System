require('dotenv').config();
const mongoose = require('mongoose');
const Quiz = require('./models/Quiz');

async function check() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const count = await Quiz.countDocuments();
    console.log(`Total questions: ${count}`);
    const sample = await Quiz.findOne();
    if (sample) {
      console.log('Sample question:', sample.question);
      console.log('Has idealAnswer field?', 'idealAnswer' in sample);
      console.log('idealAnswer value:', sample.idealAnswer?.substring(0, 80));
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
check();