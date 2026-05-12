require('dotenv').config();
const mongoose = require('mongoose');
const JobDescription = require('./models/JobDescription');

const allJDs = [
  { title: 'Frontend Developer', company: 'TechCorp', requiredSkills: ['react', 'javascript', 'html', 'css', 'tailwind css'], description: 'Build responsive UIs.', location: 'Remote' },
  { title: 'Backend Developer', company: 'DataSys', requiredSkills: ['node.js', 'express', 'mongodb', 'python'], description: 'Develop REST APIs.', location: 'Bangalore' },
  { title: 'Full Stack Developer', company: 'StartupX', requiredSkills: ['react', 'node.js', 'mongodb', 'javascript', 'express', 'html', 'css'], description: 'End-to-end development.', location: 'Hyderabad' },
  { title: 'Data Scientist', company: 'AI Labs', requiredSkills: ['python', 'pandas', 'numpy', 'machine learning', 'tensorflow'], description: 'Build ML models.', location: 'Pune' },

  { title: 'Software Development Engineer (SDE)', company: 'Amazon', requiredSkills: ['java', 'python', 'data structures', 'algorithms', 'system design'], description: 'Full lifecycle development.', location: 'Bangalore' },
  { title: 'Web Developer – Frontend', company: 'Flipkart', requiredSkills: ['react', 'javascript', 'html', 'css', 'redux'], description: 'Client‑side development.', location: 'Remote' },
  { title: 'Web Developer – Backend', company: 'Paytm', requiredSkills: ['node.js', 'express', 'mongodb', 'sql', 'rest api'], description: 'Server‑side logic.', location: 'Noida' },
  { title: 'Web Developer – Full Stack', company: 'Microsoft', requiredSkills: ['react', 'node.js', 'mongodb', 'javascript', 'html', 'css'], description: 'Full stack web apps.', location: 'Hyderabad' },
  { title: 'Data Analyst', company: 'Deloitte', requiredSkills: ['sql', 'excel', 'python', 'pandas', 'tableau', 'data visualization'], description: 'Analyze and visualize data.', location: 'Mumbai' },
  { title: 'ML/AI Engineer', company: 'Google', requiredSkills: ['python', 'tensorflow', 'pytorch', 'machine learning', 'deep learning'], description: 'Build AI models.', location: 'Bangalore' },
  { title: 'Cybersecurity Analyst', company: 'Wipro', requiredSkills: ['network security', 'firewalls', 'linux', 'ethical hacking', 'risk assessment'], description: 'Protect systems from threats.', location: 'Chennai' },
  { title: 'DevOps Engineer', company: 'IBM', requiredSkills: ['docker', 'kubernetes', 'jenkins', 'aws', 'linux', 'terraform'], description: 'CI/CD and cloud infrastructure.', location: 'Pune' },
  { title: 'Cloud Engineer', company: 'AWS', requiredSkills: ['aws', 'ec2', 's3', 'lambda', 'cloudformation', 'python'], description: 'Manage cloud resources.', location: 'Remote' },
  { title: 'Mobile App Developer (Android)', company: 'Samsung', requiredSkills: ['kotlin', 'java', 'android studio', 'xml', 'firebase'], description: 'Native Android apps.', location: 'Delhi' },
  { title: 'Mobile App Developer (iOS)', company: 'Apple', requiredSkills: ['swift', 'swiftui', 'xcode', 'ios', 'core data'], description: 'Native iOS apps.', location: 'Remote' },
  { title: 'Mobile App Developer (Cross‑platform)', company: 'Uber', requiredSkills: ['react native', 'javascript', 'redux', 'expo'], description: 'Cross‑platform mobile apps.', location: 'Bangalore' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await JobDescription.deleteMany();
    await JobDescription.insertMany(allJDs);
    console.log(` ${allJDs.length} Job Descriptions inserted into Atlas (no experience requirements)`);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();