const mongoose = require('mongoose');
require('dotenv').config();
const Quiz = require('./models/Quiz');

const missingQuestions = [
  {
    skill: "react native",
    company: "General",
    question: "What is React Native?",
    idealAnswer: "React Native is a framework for building native mobile apps using React. It renders to native iOS/Android components, not a WebView.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "react native",
    company: "General",
    question: "Difference between React and React Native?",
    idealAnswer: "React targets web DOM; React Native targets native mobile components. React uses div/span, React Native uses View/Text.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "redux",
    company: "General",
    question: "What is Redux?",
    idealAnswer: "Redux is a predictable state container for JS apps. It uses a single store, actions, and reducers to manage state immutably.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "redux",
    company: "General",
    question: "What are the three principles of Redux?",
    idealAnswer: "1. Single source of truth (the store). 2. State is read-only (actions). 3. Changes via pure reducer functions.",
    type: "text",
    difficulty: "advanced"
  },
  {
    skill: "expo",
    company: "General",
    question: "What is Expo?",
    idealAnswer: "Expo is a toolchain for React Native that simplifies development, offering managed workflow, over‑the‑air updates, and no native code required.",
    type: "text",
    difficulty: "intermediate"
  }
];

async function add() {
  await mongoose.connect(process.env.MONGODB_URI);
  for (const q of missingQuestions) {
    const exists = await Quiz.findOne({ question: q.question });
    if (!exists) await Quiz.create(q);
  }
  console.log(" Missing skills questions added.");
  process.exit();
}
add();