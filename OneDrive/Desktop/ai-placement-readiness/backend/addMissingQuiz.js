const mongoose = require('mongoose');
require('dotenv').config();

const Quiz = mongoose.model('Quiz', new mongoose.Schema({
  company: String, skill: String, type: String, question: String, idealAnswer: String
}));

const questions = [
  { skill: "redux", company: "General", question: "What is Redux?", idealAnswer: "Redux is a state management library with a single immutable store, actions, and reducers.", type: "text" },
  { skill: "redux", company: "General", question: "What are the three principles of Redux?", idealAnswer: "Single source of truth, state is read-only, changes are made with pure functions.", type: "text" },
  { skill: "react native", company: "General", question: "What is React Native?", idealAnswer: "React Native is a framework for building native mobile apps using React.", type: "text" },
  { skill: "react native", company: "General", question: "Difference between React and React Native?", idealAnswer: "React for web (DOM), React Native for mobile (native components).", type: "text" },
  { skill: "expo", company: "General", question: "What is Expo?", idealAnswer: "Expo is a toolchain for React Native that simplifies development with managed workflows.", type: "text" }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  for (let q of questions) {
    await Quiz.updateOne({ question: q.question }, { $set: q }, { upsert: true });
    console.log(` Added: ${q.skill} - ${q.question}`);
  }
  console.log("Done.");
  process.exit();
}
seed();