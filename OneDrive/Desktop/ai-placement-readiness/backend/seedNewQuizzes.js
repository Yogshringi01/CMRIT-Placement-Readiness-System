// backend/seedNewQuizzes.js
const mongoose = require('mongoose');
require('dotenv').config();
const Quiz = require('./models/Quiz');

const newQuestions = [
  // JavaScript (SAP, Ellucian)
  { skill: "javascript", company: "SAP", question: "How does debugging happen in JavaScript?", type: "text", difficulty: "intermediate" },
  { skill: "javascript", company: "Ellucian", question: "What are the basics of JavaScript?", type: "text", difficulty: "beginner" },
  { skill: "javascript", company: "Ellucian", question: "What is the history and progress of JavaScript?", type: "text", difficulty: "beginner" },
  { skill: "javascript", company: "Ellucian", question: "What are ES6 concepts in JavaScript?", type: "text", difficulty: "intermediate" },

  // Frontend / React / HTML / CSS
  { skill: "react", company: "SAP", question: "What is React.js?", type: "text", difficulty: "intermediate" },
  { skill: "react", company: "SAP", question: "What is JSX in React?", type: "text", difficulty: "intermediate" },
  { skill: "react", company: "Ellucian", question: "What are the basic concepts of React?", type: "text", difficulty: "beginner" },
  { skill: "react", company: "Ellucian", question: "What are the differences between CSS and Tailwind CSS in React applications?", type: "text", difficulty: "intermediate" },
  { skill: "react", company: "Ellucian", question: "What are the basics to intermediate concepts of React?", type: "text", difficulty: "intermediate" },
  { skill: "react", company: "Eurofins", question: "What are React.js concepts used in web applications?", type: "text", difficulty: "intermediate" },
  { skill: "html", company: "Ellucian", question: "What are the basic concepts of HTML?", type: "text", difficulty: "beginner" },
  { skill: "css", company: "Ellucian", question: "What are the basic concepts of CSS?", type: "text", difficulty: "beginner" },
  { skill: "css", company: "Ellucian", question: "What is the difference between CSS and Tailwind CSS?", type: "text", difficulty: "intermediate" },

  // Python
  { skill: "python", company: "SAP", question: "Which language executes differently in terms of interpretability and compilability between Java, Python, and C?", type: "text", difficulty: "advanced" },
  { skill: "python", company: "Eurofins", question: "What are Python concepts?", type: "text", difficulty: "intermediate" },
  { skill: "python", company: "Quinbay Technologies", question: "What are the basics of Python?", type: "text", difficulty: "beginner" },
  { skill: "python", company: "Ellucian", question: "What is the difference between list, set, and tuple in Python?", type: "text", difficulty: "intermediate" },
  { skill: "python", company: "Ellucian", question: "What are super and __init__ keywords in Python?", type: "text", difficulty: "intermediate" },
  { skill: "python", company: "Ellucian", question: "What are context managers in Python?", type: "text", difficulty: "advanced" },
  { skill: "python", company: "Ellucian", question: "What are Python packages?", type: "text", difficulty: "intermediate" },
  { skill: "python", company: "Cognizant", question: "What are the basic syntax and definitions in Python?", type: "text", difficulty: "beginner" },

  // Java
  { skill: "java", company: "SAP", question: "How can abstraction be implemented in Java?", type: "text", difficulty: "intermediate" },
  { skill: "java", company: "Quinbay Technologies", question: "What are the basics of Java?", type: "text", difficulty: "beginner" },
  { skill: "java", company: "Ellucian", question: "What is the difference between method overloading and method overriding in Java?", type: "text", difficulty: "intermediate" },
  { skill: "java", company: "SAP", question: "Which language executes differently in terms of interpretability and compilability between Java, Python, and C?", type: "text", difficulty: "advanced" },
  { skill: "java", company: "Eurofins", question: "What are interfaces in Java and how are they different from abstract classes?", type: "text", difficulty: "intermediate" },
  { skill: "java", company: "Ellucian", question: "Explain polymorphism in Java with an example.", type: "text", difficulty: "intermediate" },
  { skill: "java", company: "Ellucian", question: "What are constructors in Java?", type: "text", difficulty: "beginner" },
  { skill: "java", company: "Ellucian", question: "What are static functions in Java?", type: "text", difficulty: "intermediate" },
  { skill: "java", company: "Ellucian", question: "What are the types of inheritance in Java?", type: "text", difficulty: "intermediate" },

  // MySQL / SQL
  { skill: "sql", company: "SAP", question: "What are SQL queries?", type: "text", difficulty: "beginner" },
  { skill: "sql", company: "SAP", question: "What are SQL joins?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "MAERSK", question: "What are SQL window functions?", type: "text", difficulty: "advanced" },
  { skill: "sql", company: "MAERSK", question: "What is the SQL WHERE clause?", type: "text", difficulty: "beginner" },
  { skill: "sql", company: "Cognizant", question: "Explain different types of joins in SQL.", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "Cognizant", question: "What is the difference between primary key and foreign key?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "Infosys", question: "What is the difference between DBMS and RDBMS?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "Infosys", question: "What is a database trigger?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "Ellucian", question: "Explain SQL queries related to finding the second highest salary.", type: "text", difficulty: "advanced" },
  { skill: "sql", company: "Ellucian", question: "What is SQL and how is it different from MongoDB?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "Ellucian", question: "Do SQL and MongoDB require schemas? How is data stored in both?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "Cognizant", question: "How do you create tables in SQL?", type: "text", difficulty: "beginner" },
  { skill: "sql", company: "SAP", question: "What are DML and DDL commands?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "SAP", question: "What are ACID properties?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "SAP", question: "What are database constraints and indexing?", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "SAP", question: "Give an example of a LEFT JOIN and write the SQL query for it.", type: "text", difficulty: "intermediate" },
  { skill: "sql", company: "SAP", question: "What is the difference between MySQL and MongoDB?", type: "text", difficulty: "intermediate" },

  // MongoDB
  { skill: "mongodb", company: "SAP", question: "What is the difference between MySQL and MongoDB?", type: "text", difficulty: "intermediate" },
  { skill: "mongodb", company: "Quinbay Technologies", question: "Explain DBMS concepts related to SQL and NoSQL databases.", type: "text", difficulty: "intermediate" },
  { skill: "mongodb", company: "Ellucian", question: "Does MongoDB require a schema? How is data stored in MongoDB?", type: "text", difficulty: "intermediate" },

  // Machine Learning
  { skill: "ml_ai", company: "SAP", question: "What is machine learning?", type: "text", difficulty: "beginner" },
  { skill: "ml_ai", company: "SAP", question: "What is supervised learning?", type: "text", difficulty: "beginner" },
  { skill: "ml_ai", company: "SAP", question: "What is unsupervised learning?", type: "text", difficulty: "beginner" },
  { skill: "ml_ai", company: "SAP", question: "What is reinforcement learning?", type: "text", difficulty: "beginner" },
  { skill: "ml_ai", company: "SAP", question: "Give examples of supervised and unsupervised learning algorithms.", type: "text", difficulty: "intermediate" },
  { skill: "ml_ai", company: "SAP", question: "Is KNN a supervised or unsupervised learning algorithm?", type: "text", difficulty: "intermediate" },
  { skill: "ml_ai", company: "Quinbay Technologies", question: "Explain ML-based concepts related to projects.", type: "text", difficulty: "intermediate" },

  // LLM, Transformers, Deep Learning
  { skill: "ml_ai", company: "MAERSK", question: "What are the basics of Large Language Models?", type: "text", difficulty: "intermediate" },
  { skill: "ml_ai", company: "Ellucian", question: "Write an LLM prompt to design a TO-DO application with complete frontend and backend and explain the code.", type: "text", difficulty: "advanced" },
  { skill: "ml_ai", company: "MAERSK", question: "What are the introductory concepts of Transformers?", type: "text", difficulty: "advanced" },
  { skill: "ml_ai", company: "MAERSK", question: "What are ReLU and Sigmoid functions?", type: "text", difficulty: "intermediate" },
  { skill: "ml_ai", company: "MAERSK", question: "What are the basics of neural networks?", type: "text", difficulty: "intermediate" },

  // Node.js, Express
  { skill: "nodejs", company: "Ellucian", question: "What are the basics to intermediate concepts of Node.js?", type: "text", difficulty: "intermediate" },
  { skill: "nodejs", company: "Ellucian", question: "What is the history and progress of Node.js?", type: "text", difficulty: "beginner" },
  { skill: "nodejs", company: "Ellucian", question: "What is middleware in Node.js applications?", type: "text", difficulty: "intermediate" },
  { skill: "express", company: "Placement 2024–25", question: "What is middleware in Express.js?", type: "text", difficulty: "intermediate" },
  { skill: "express", company: "Placement 2024–25", question: "How does routing work in Express.js?", type: "text", difficulty: "intermediate" },

  // AWS, Docker, C
  { skill: "cloud", company: "Ellucian", question: "What are AWS cloud concepts?", type: "text", difficulty: "intermediate" },
  { skill: "cloud", company: "Infosys", question: "Explain cloud technology concepts in AWS.", type: "text", difficulty: "intermediate" },
  { skill: "cloud", company: "Ellucian", question: "What are cloud-based concepts and implementations?", type: "text", difficulty: "intermediate" },
  { skill: "docker", company: "Ellucian", question: "Why is Docker considered lightweight?", type: "text", difficulty: "intermediate" },
  { skill: "c", company: "SAP", question: "Which language executes differently in terms of interpretability and compilability between Java, Python, and C?", type: "text", difficulty: "advanced" },
  { skill: "c", company: "Ellucian", question: "What are the basics of C programming?", type: "text", difficulty: "beginner" },
  { skill: "c", company: "Cognizant", question: "What is the difference between C and C++?", type: "text", difficulty: "intermediate" },

  // Communication, Problem Solving, Agile, Leadership
  { skill: "communication", company: "SAP", question: "Tell me about the hackathon event mentioned in your resume. What was the problem statement and how did you contribute?", type: "text", difficulty: "intermediate" },
  { skill: "communication", company: "Infosys", question: "Explain your project.", type: "text", difficulty: "intermediate" },
  { skill: "communication", company: "Ellucian", question: "Explain the projects mentioned in your resume in detail.", type: "text", difficulty: "intermediate" },
  { skill: "communication", company: "Eurofins", question: "Explain the projects mentioned in your resume in detail.", type: "text", difficulty: "intermediate" },
  { skill: "communication", company: "Ellucian", question: "Demonstrate your project and explain parts of the codebase.", type: "text", difficulty: "advanced" },
  { skill: "dsa", company: "Infosys", question: "Explain Bellman-Ford algorithm.", type: "text", difficulty: "advanced" },
  { skill: "dsa", company: "SAP", question: "What is the difference between Tree and Graph?", type: "text", difficulty: "intermediate" },
  { skill: "dsa", company: "SAP", question: "What are DFS and BFS algorithms?", type: "text", difficulty: "intermediate" },
  { skill: "dsa", company: "Ellucian", question: "What is the difference between primary key, foreign key, and composite key?", type: "text", difficulty: "intermediate" },
  { skill: "dsa", company: "Ellucian", question: "What are linked list operations?", type: "text", difficulty: "intermediate" },
  { skill: "dsa", company: "Ellucian", question: "Explain hashing and encryption concepts.", type: "text", difficulty: "intermediate" },
  { skill: "dsa", company: "Eurofins", question: "How does web architecture work?", type: "text", difficulty: "intermediate" },

  // Agile / Security / Web concepts
  { skill: "security", company: "Ellucian", question: "What is authentication in web applications?", type: "text", difficulty: "intermediate" },
  { skill: "security", company: "Ellucian", question: "How do you handle cookies and sessions?", type: "text", difficulty: "intermediate" },
  { skill: "security", company: "Ellucian", question: "How do you secure a website?", type: "text", difficulty: "intermediate" },
  { skill: "security", company: "Ellucian", question: "What are HTTPS methods?", type: "text", difficulty: "beginner" },
  { skill: "security", company: "Ellucian", question: "What are HTTPS status codes?", type: "text", difficulty: "beginner" },
  { skill: "architecture", company: "Eurofins", question: "What is MVC architecture?", type: "text", difficulty: "intermediate" },
  { skill: "java", company: "Ellucian", question: "How does exception handling work in applications?", type: "text", difficulty: "intermediate" },

  // Leadership (merged with communication)
  { skill: "leadership", company: "SAP", question: "Explain your contribution in projects and hackathons.", type: "text", difficulty: "intermediate" },
  { skill: "leadership", company: "Infosys", question: "Explain your contribution in projects and hackathons.", type: "text", difficulty: "intermediate" },

  // REST API, Git, GitHub, PostgreSQL, Firebase, Android, Flutter, TensorFlow, Pandas, NumPy
  { skill: "restapi", company: "Placement 2024–25", question: "What is REST API?", type: "text", difficulty: "intermediate" },
  { skill: "restapi", company: "Placement 2024–25", question: "What are HTTP methods used in REST APIs?", type: "text", difficulty: "intermediate" },
  { skill: "restapi", company: "Placement 2024–25", question: "What is the difference between PUT and PATCH methods?", type: "text", difficulty: "advanced" },
  { skill: "restapi", company: "Placement 2024–25", question: "What are status codes in REST APIs?", type: "text", difficulty: "intermediate" },
  { skill: "git", company: "Placement 2024–25", question: "What is Git?", type: "text", difficulty: "beginner" },
  { skill: "git", company: "Placement 2024–25", question: "What is the difference between Git and GitHub?", type: "text", difficulty: "beginner" },
  { skill: "git", company: "Placement 2024–25", question: "What are Git commands used for branching and merging?", type: "text", difficulty: "intermediate" },
  { skill: "github", company: "Placement 2024–25", question: "What is GitHub?", type: "text", difficulty: "beginner" },
  { skill: "github", company: "Placement 2024–25", question: "How do pull requests work in GitHub?", type: "text", difficulty: "intermediate" },
  { skill: "postgresql", company: "Placement 2024–25", question: "What is normalization in PostgreSQL databases?", type: "text", difficulty: "intermediate" },
  { skill: "postgresql", company: "Placement 2024–25", question: "Explain primary key and foreign key constraints.", type: "text", difficulty: "intermediate" },
  { skill: "firebase", company: "Placement 2024–25", question: "What is Firebase?", type: "text", difficulty: "beginner" },
  { skill: "firebase", company: "Placement 2024–25", question: "What are Firebase authentication services?", type: "text", difficulty: "intermediate" },
  { skill: "android", company: "Placement 2024–25", question: "What are Android activity lifecycle methods?", type: "text", difficulty: "intermediate" },
  { skill: "android", company: "Placement 2024–25", question: "What is an Intent in Android?", type: "text", difficulty: "intermediate" },
  { skill: "flutter", company: "Placement 2024–25", question: "What is StatefulWidget in Flutter?", type: "text", difficulty: "intermediate" },
  { skill: "flutter", company: "Placement 2024–25", question: "What is the difference between StatefulWidget and StatelessWidget?", type: "text", difficulty: "intermediate" },
  { skill: "tensorflow", company: "Placement 2024–25", question: "What is TensorFlow used for?", type: "text", difficulty: "intermediate" },
  { skill: "tensorflow", company: "Placement 2024–25", question: "How are tensors represented in TensorFlow?", type: "text", difficulty: "intermediate" },
  { skill: "pandas", company: "Placement 2024–25", question: "What is a DataFrame in Pandas?", type: "text", difficulty: "intermediate" },
  { skill: "pandas", company: "Placement 2024–25", question: "How do you handle missing values in Pandas?", type: "text", difficulty: "intermediate" },
  { skill: "numpy", company: "Placement 2024–25", question: "What is NumPy array broadcasting?", type: "text", difficulty: "advanced" },
  { skill: "numpy", company: "Placement 2024–25", question: "What is the difference between Python lists and NumPy arrays?", type: "text", difficulty: "intermediate" }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  // Delete all existing quizzes
  await Quiz.deleteMany({});
  await Quiz.insertMany(newQuestions);
  console.log(` Replaced with ${newQuestions.length} new skill‑specific questions.`);
  process.exit();
}
seed();