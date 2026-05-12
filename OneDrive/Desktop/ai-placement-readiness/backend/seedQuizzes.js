const mongoose = require('mongoose');
require('dotenv').config();
const Quiz = require('./models/Quiz');
const quizData = require('./quizzes.json');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Quiz.deleteMany();
  await Quiz.insertMany(quizData);
  console.log(` Seeded ${quizData.length} quiz questions`);
  process.exit();
}
seed();