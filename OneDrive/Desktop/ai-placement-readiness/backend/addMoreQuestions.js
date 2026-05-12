const mongoose = require('mongoose');
require('dotenv').config();

const quizSchema = new mongoose.Schema({
  company: String,
  skill: String,
  type: String,
  question: String,
  idealAnswer: String,
  difficulty: String
});

const Quiz = mongoose.model('Quiz', quizSchema);

const moreQuestions = [
  {
    skill: "react native",
    company: "General",
    question: "What is React Native?",
    idealAnswer: "React Native is a framework for building native mobile apps using React. It allows writing components in JavaScript/React that render as native iOS and Android UI components. Unlike Cordova, it uses native rendering, not WebView.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "react native",
    company: "General",
    question: "What is the difference between React Native and React?",
    idealAnswer: "React is for web apps, rendering to DOM. React Native is for mobile apps, rendering to native iOS/Android components. React uses div/span HTML tags, React Native uses View, Text, ScrollView components. Navigation differs: React Router vs React Navigation.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "redux",
    company: "General",
    question: "What is Redux?",
    idealAnswer: "Redux is a state management library for JavaScript apps, commonly used with React. It uses a single immutable store, actions to describe changes, and reducers to update state based on actions. It follows unidirectional data flow.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "redux",
    company: "General",
    question: "What are the three principles of Redux?",
    idealAnswer: "Three principles of Redux: 1) Single source of truth – the global store, 2) State is read-only – only changed by dispatching actions, 3) Changes are made with pure functions – reducers that take previous state and action, return next state.",
    type: "text",
    difficulty: "advanced"
  },
  {
    skill: "expo",
    company: "General",
    question: "What is Expo in React Native development?",
    idealAnswer: "Expo is a framework and platform for building React Native apps. It provides tools like Expo CLI, Expo Go app for testing, and managed workflow that handles native dependencies, builds, and updates without writing native code.",
    type: "text",
    difficulty: "intermediate"
  },
  {
    skill: "expo",
    company: "General",
    question: "What is the difference between Expo and bare React Native?",
    idealAnswer: "Expo managed workflow abstracts native code, allows over-the-air updates, easier setup, but limited to Expo's supported libraries. Bare React Native gives full native control, allows any native module, but requires XCode/Android Studio setup.",
    type: "text",
    difficulty: "advanced"
  }
];

async function addQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    for (const q of moreQuestions) {
      const existing = await Quiz.findOne({ question: q.question });
      if (!existing) {
        await Quiz.create(q);
        console.log(` Added: ${q.skill} - ${q.question.substring(0, 50)}...`);
      } else {
        console.log(`⏭️ Already exists: ${q.question.substring(0, 50)}...`);
      }
    }
    
    console.log('Done!');
    process.exit();
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

addQuestions();