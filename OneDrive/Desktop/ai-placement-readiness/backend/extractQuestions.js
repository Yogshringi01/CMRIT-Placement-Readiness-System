// backend/extractQuestions.js (keyword-based, no API)
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const skillKeywords = {
  'python': ['python', 'numpy', 'pandas', 'django', 'flask'],
  'javascript': ['javascript', 'js', 'react', 'node.js', 'express', 'jsx'],
  'java': ['java', 'jvm', 'spring', 'hibernate'],
  'sql': ['sql', 'mysql', 'database', 'query', 'join', 'acid', 'dbms'],
  'dsa': ['data structure', 'algorithm', 'tree', 'graph', 'dfs', 'bfs', 'linked list', 'stack', 'queue', 'sort', 'search', 'palindrome'],
  'html_css': ['html', 'css', 'tailwind', 'bootstrap'],
  'os': ['operating system', 'deadlock', 'scheduling', 'paging', 'thread'],
  'cn': ['osi', 'tcp/ip', 'ip address', 'mac', 'subnet', 'router', 'networking'],
  'cloud': ['aws', 'ec2', 's3', 'lambda', 'docker', 'kubernetes'],
  'ml_ai': ['machine learning', 'ml', 'ai', 'neural network', 'tensorflow', 'llm', 'nlp'],
  'linux': ['linux', 'unix', 'command', 'tomcat'],
  'oops': ['oops', 'encapsulation', 'inheritance', 'polymorphism', 'abstraction', 'class', 'object']
};

function detectSkill(questionText) {
  const lower = questionText.toLowerCase();
  for (const [skill, keywords] of Object.entries(skillKeywords)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) return skill;
    }
  }
  return 'general';
}

function splitQuestions(cellText) {
  if (!cellText || typeof cellText !== 'string') return [];
  let lines = cellText.split(/\r?\n/);
  let questions = [];
  let current = '';
  for (let line of lines) {
    line = line.trim();
    if (!line) continue;
    if (/^\d+\./.test(line)) {
      if (current) questions.push(current);
      current = line;
    } else {
      current += ' ' + line;
    }
  }
  if (current) questions.push(current);
  return questions;
}

function processSheet(company, techRaw, progRaw) {
  const questions = [];
  const techItems = splitQuestions(techRaw);
  const progItems = splitQuestions(progRaw);

  for (let text of techItems) {
    const skill = detectSkill(text);
    questions.push({
      company,
      skill,
      type: 'text',
      question: text,
      difficulty: 'intermediate'
    });
  }

  for (let text of progItems) {
    const skill = detectSkill(text);
    questions.push({
      company,
      skill,
      type: 'coding',
      question: text,
      difficulty: 'advanced'
    });
  }
  return questions;
}

function extractAllFiles() {
  const excelDir = path.join(__dirname, 'excel_files');
  if (!fs.existsSync(excelDir)) {
    console.error('❌ Folder "excel_files" not found.');
    process.exit(1);
  }

  const files = fs.readdirSync(excelDir).filter(f => f.endsWith('.xlsx'));
  if (files.length === 0) {
    console.error('❌ No .xlsx files found.');
    process.exit(1);
  }

  let allQuestions = [];

  for (const file of files) {
    console.log(`📄 Processing ${file}...`);
    const filePath = path.join(excelDir, file);
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet);

    for (const row of rows) {
      const company = row['Company name'] || row['Company Name'];
      if (!company) continue;
      const techRaw = row['Technical Questions'] || '';
      const progRaw = row['Programming questions'] || '';
      const questions = processSheet(company, techRaw, progRaw);
      allQuestions.push(...questions);
    }
  }

  const outputPath = path.join(__dirname, 'quizzes.json');
  fs.writeFileSync(outputPath, JSON.stringify(allQuestions, null, 2));
  console.log(` Extracted ${allQuestions.length} questions to quizzes.json`);
}

extractAllFiles();