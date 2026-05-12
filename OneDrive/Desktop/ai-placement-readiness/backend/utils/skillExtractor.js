const natural = require('natural');
const TfIdf = natural.TfIdf;

// Predefined skill keywords
const skillKeywords = ["python","java","javascript","c","typescript","react","angular","vue","next.js",
  "nuxt.js","node.js","express","nestjs","django","flask","fastapi","spring boot","spring framework",
  "c#",".net","asp.net","php","laravel","symfony","ruby","ruby on rails","golang","rust",
  "swift","kotlin","android","ios","flutter","react native","ionic","html","css","sass",
  "tailwind css","bootstrap","jquery","ajax","graphql","rest api","mongodb","mysql","postgresql",
  "sqlite","oracle","sql server","mariadb","firebase","dynamodb","cassandra","redis",
  "elasticsearch","aws","azure","google cloud","gcp","lambda","ec2","s3","terraform","docker",
  "kubernetes","jenkins","github actions","gitlab ci","circleci","ansible","prometheus","grafana",
  "git","github","bitbucket","gitlab","jira","confluence","slack","agile","scrum","kanban",
  "tensorflow","pytorch","keras","scikit-learn","pandas","numpy","matplotlib","seaborn","opencv",
  "hugging face","transformers","llm","openai","langchain","nlp","computer vision",
  "deep learning","machine learning","data analysis","data visualization","tableau","power bi",
  "excel","spss","sas","communication","teamwork","leadership","problem solving",
  "critical thinking","time management","project management","adaptability","creativity",
  "emotional intelligence"];

function extractSkills(text) {
  const lowerText = text.toLowerCase();
  const foundSkills = [];
  
  for (const skill of skillKeywords) {
    if (lowerText.includes(skill)) {
      foundSkills.push(skill);
    }
  }
  
  // Removing duplicates
  return [...new Set(foundSkills)];
}

module.exports = { extractSkills };