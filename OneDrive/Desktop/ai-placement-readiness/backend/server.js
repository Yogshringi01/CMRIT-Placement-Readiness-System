const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const uploadRoute = require('./routes/upload');
const matchRoute = require('./routes/match');
const jobRolesRoute = require('./routes/jobRoles');
const quizRoute = require('./routes/quiz');
const gradeRoute = require('./routes/grade');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log(' MongoDB Atlas connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Create uploads folder if missing
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Routes
app.use('/api/upload', uploadRoute);
app.use('/api/match', matchRoute);
app.use('/api/job-roles', jobRolesRoute);
app.use('/api/quiz', quizRoute);
app.use('/api/quiz/grade', gradeRoute);

app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});