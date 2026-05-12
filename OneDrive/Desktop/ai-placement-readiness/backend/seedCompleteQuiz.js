const mongoose = require('mongoose');
require('dotenv').config();
const Quiz = require('./models/Quiz');

const allQuestionsWithAnswers = [
  // ========== JAVASCRIPT (4 questions) ==========
  {
    skill: "javascript",
    company: "SAP",
    question: "How does debugging happen in JavaScript?",
    idealAnswer: "JavaScript debugging uses browser DevTools with console.log(), debugger keyword, and breakpoints. Developers can inspect variables, step through code line by line, watch expressions, and use the call stack. Chrome DevTools, VS Code debugger, and Firefox Developer Tools are common tools for debugging JavaScript code."
  },
  {
    skill: "javascript",
    company: "Ellucian",
    question: "What are the basics of JavaScript?",
    idealAnswer: "JavaScript basics include variables (var, let, const), data types (string, number, boolean, object, array), functions, loops (for, while), conditionals (if/else, switch), events, DOM manipulation, and basic error handling with try/catch."
  },
  {
    skill: "javascript",
    company: "Ellucian",
    question: "What is the history and progress of JavaScript?",
    idealAnswer: "JavaScript was created by Brendan Eich in 1995 at Netscape. It was standardized as ECMAScript. Major versions include ES5 (2009), ES6 (2015) with classes and arrow functions, and yearly updates since. Modern JavaScript runs on browsers, Node.js for servers, and frameworks like React, Angular, and Vue."
  },
  {
    skill: "javascript",
    company: "Ellucian",
    question: "What are ES6 concepts in JavaScript?",
    idealAnswer: "ES6 concepts include arrow functions, template literals, destructuring, spread/rest operators, let/const, classes, promises, modules (import/export), default parameters, and new data structures like Map, Set, and Symbol."
  },

  // ========== REACT (16 questions) ==========
  {
    skill: "react",
    company: "SAP",
    question: "What is React.js?",
    idealAnswer: "React.js is a frontend JavaScript library for building user interfaces, especially single-page applications. It uses a component-based architecture, virtual DOM for performance optimization, and JSX syntax. Created by Facebook, it enables reusable UI components and efficient rendering."
  },
  {
    skill: "react",
    company: "SAP",
    question: "What is JSX in React?",
    idealAnswer: "JSX stands for JavaScript XML. It allows writing HTML-like syntax directly in JavaScript. React uses JSX to describe what the UI should look like. It gets transpiled to React.createElement() calls, makes code readable, prevents injection attacks, and requires proper tag closure."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What are the basic concepts of React?",
    idealAnswer: "Basic React concepts include: components (functional and class-based), JSX syntax, props for passing data from parent to child, state for managing component data, event handling, conditional rendering, lists with unique keys, and the virtual DOM for performance."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What are the differences between CSS and Tailwind CSS in React applications?",
    idealAnswer: "CSS uses global styles with separate files or modules. Tailwind CSS is a utility-first framework with pre-defined classes like 'flex', 'pt-4', 'text-center' applied directly in JSX. Tailwind enables faster development, consistent design systems, and produces smaller CSS bundles through purging unused styles."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What are the basics to intermediate concepts of React?",
    idealAnswer: "Basic: components, JSX, props, state, events. Intermediate: hooks (useState, useEffect, useContext, useReducer), lifting state up, conditional rendering, lists and keys, forms with controlled components, context API for global state, and React Router for navigation."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What are React.js concepts used in web applications?",
    idealAnswer: "React concepts in web apps include reusable components, state management with useState/useReducer, side effects with useEffect, props drilling, context API for avoiding prop drilling, routing with React Router, data fetching with axios/fetch, and form handling with controlled components."
  },
  {
    skill: "react",
    company: "Eurofins",
    question: "What are the basic concepts of HTML?",
    idealAnswer: "HTML basics include elements (div, p, h1-h6), attributes (id, class, src, href), tags (opening and closing), semantic elements (header, nav, section, article), forms (input, button, select), tables, lists (ul, ol), and document structure (html, head, body)."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What are the basic concepts of CSS?",
    idealAnswer: "CSS basics include selectors (class, id, element, descendant), properties (color, margin, padding), values, box model (margin, border, padding, content), display properties (block, inline, flex, grid), positioning (relative, absolute, fixed, sticky), and responsive design with media queries."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What is the difference between CSS and Tailwind CSS?",
    idealAnswer: "CSS requires writing custom styles in separate files, leading to global scope and naming conflicts. Tailwind CSS provides utility classes like 'flex', 'p-4', 'text-center' directly in HTML/JSX, offering faster development, built-in responsive design, consistent spacing, and automatic purging of unused styles."
  },
  {
    skill: "react",
    company: "Ellucian",
    question: "What is middleware in Express.js?",
    idealAnswer: "Middleware in Express.js are functions that execute during the request-response cycle. They have access to request and response objects. Middleware can execute code, modify req/res, end the request cycle, or call next(). Common examples: body-parser, cors, morgan, authentication, and error handlers."
  },
  {
    skill: "react",
    company: "Placement 2024-25",
    question: "How does routing work in Express.js?",
    idealAnswer: "Routing in Express.js defines how an application responds to client requests at specific endpoints. Using app.get(), app.post(), app.put(), app.delete() methods. Routes can have parameters (req.params), query strings (req.query), and use route handlers that send responses with res.send() or res.json()."
  },
  {
    skill: "react",
    company: "Placement 2024-25",
    question: "What is REST API?",
    idealAnswer: "REST API (Representational State Transfer) is an architectural style for web services using HTTP methods: GET to retrieve data, POST to create, PUT/PATCH to update, DELETE to remove. It uses stateless communication, returns data in JSON/XML format, and resources are identified by URLs."
  },
  {
    skill: "react",
    company: "Placement 2024-25",
    question: "What are HTTP methods used in REST APIs?",
    idealAnswer: "HTTP methods in REST APIs include: GET for retrieving resources, POST for creating resources, PUT for full updates, PATCH for partial updates, DELETE for removal. Additional methods: HEAD for headers only, OPTIONS for allowed methods, and CONNECT for tunneling."
  },
  {
    skill: "react",
    company: "Placement 2024-25",
    question: "What is the difference between PUT and PATCH methods?",
    idealAnswer: "PUT replaces the entire resource with the provided data. It requires sending the complete resource representation. PATCH applies partial updates to a resource, only changing specified fields. PUT is idempotent (same request yields same result), PATCH may not be idempotent."
  },
  {
    skill: "react",
    company: "Placement 2024-25",
    question: "What are status codes in REST APIs?",
    idealAnswer: "HTTP status codes: 2xx success (200 OK, 201 Created), 3xx redirection (301 Moved Permanently, 304 Not Modified), 4xx client errors (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found), 5xx server errors (500 Internal Server Error, 503 Service Unavailable)."
  },
  {
    skill: "react",
    company: "Eurofins",
    question: "How does web architecture work?",
    idealAnswer: "Web architecture consists of client (browser) sending HTTP requests to server, which processes the request (routes, controllers, business logic), interacts with database if needed, and returns HTTP response with HTML/JSON. Modern architectures include frontend SPA frameworks, backend APIs, and cloud services."
  },

  // ========== PYTHON (8 questions) ==========
  {
    skill: "python",
    company: "SAP",
    question: "Which language executes differently in terms of interpretability and compilability between Java, Python, and C?",
    idealAnswer: "C is compiled directly to machine code. Java is compiled to bytecode then JIT-compiled by JVM. Python is interpreted line by line. Python is the slowest for execution due to interpretation, C is fastest, Java is intermediate. Python uses dynamic typing, Java/C use static typing."
  },
  {
    skill: "python",
    company: "Eurofins",
    question: "What are Python concepts?",
    idealAnswer: "Python concepts include dynamic typing, indentation-based blocks, list comprehensions, generators, decorators, context managers, lambda functions, object-oriented programming (classes, inheritance), exception handling, modules and packages, and extensive standard library."
  },
  {
    skill: "python",
    company: "Quinbay Technologies",
    question: "What are the basics of Python?",
    idealAnswer: "Python basics include variables (no type declaration), data types (int, float, str, list, tuple, dict, set), control flow (if/elif/else, for, while), functions (def), classes, exception handling (try/except), file operations (open, read, write), and imports for modules."
  },
  {
    skill: "python",
    company: "Ellucian",
    question: "What is the difference between list, set, and tuple in Python?",
    idealAnswer: "List: ordered, mutable, allows duplicates, uses []. Set: unordered, mutable, no duplicates, uses {}. Tuple: ordered, immutable, allows duplicates, uses (). Lists use more memory, sets provide O(1) lookup, tuples are faster for iteration and can be used as dictionary keys."
  },
  {
    skill: "python",
    company: "Ellucian",
    question: "What are super and __init__ keywords in Python?",
    idealAnswer: "__init__ is the constructor method called when a class instance is created. super() returns a proxy object that delegates method calls to parent or sibling classes, used to call parent class constructors (super().__init__()) and avoid diamond inheritance issues in multiple inheritance."
  },
  {
    skill: "python",
    company: "Ellucian",
    question: "What are context managers in Python?",
    idealAnswer: "Context managers manage resources using 'with' statement. They ensure proper setup and teardown (e.g., file closing, lock release). Implemented using __enter__ and __exit__ methods or contextlib.contextmanager decorator. Examples: open(), threading.Lock, closing database connections."
  },
  {
    skill: "python",
    company: "Ellucian",
    question: "What are Python packages?",
    idealAnswer: "Python packages are directories containing modules and an __init__.py file. They provide code organization and namespace management. Packages can be installed via pip from PyPI. Popular packages: numpy, pandas, requests, django, flask, matplotlib for various tasks."
  },
  {
    skill: "python",
   company: "Cognizant",
    question: "What are the basic syntax and definitions in Python?",
    idealAnswer: "Python syntax features: no semicolons, indentation determines blocks, # for comments, dynamic typing, functions defined with def, classes with class, if/elif/else, for/in loops, while loops, try/except for errors, and 'import' for modules. Variables are assigned with =."
  },

  // ========== JAVA (9 questions) ==========
  {
    skill: "java",
    company: "SAP",
    question: "How can abstraction be implemented in Java?",
    idealAnswer: "Abstraction in Java hides implementation details and shows only functionality. Implemented using abstract classes (using 'abstract' keyword) with abstract methods, and interfaces (using 'interface' keyword). Abstract classes can have concrete and abstract methods, interfaces have only abstract methods (before Java 8)."
  },
  {
    skill: "java",
    company: "Quinbay Technologies",
    question: "What are the basics of Java?",
    idealAnswer: "Java basics include: classes and objects, primitive types (int, double, boolean), control flow (if, for, while), methods, arrays, inheritance (extends), polymorphism, encapsulation (private + getters/setters), exception handling (try/catch), and the main method: public static void main(String[] args)."
  },
  {
    skill: "java",
    company: "Ellucian",
    question: "What is the difference between method overloading and method overriding in Java?",
    idealAnswer: "Overloading: same method name, different parameters (type, number, order), compile-time polymorphism, can be in same or derived class. Overriding: same method signature, runtime polymorphism, requires inheritance, uses @Override annotation, and cannot have weaker access modifier."
  },
  {
    skill: "java",
    company: "Eurofins",
    question: "What are interfaces in Java and how are they different from abstract classes?",
    idealAnswer: "Interfaces define contracts with only abstract methods (before Java 8), support multiple inheritance, all methods are public by default. Abstract classes can have concrete methods and constructors, single inheritance only, can have non-public methods. Interfaces are used for capability definition, abstract classes for common base."
  },
  {
    skill: "java",
    company: "Ellucian",
    question: "Explain polymorphism in Java with an example.",
    idealAnswer: "Polymorphism means 'many forms'. Compile-time: method overloading. Runtime: method overriding using inheritance. Example: Animal class with makeSound(), Dog and Cat override it. Animal a = new Dog(); a.makeSound() calls Dog's method. Enables writing code that works with superclass type but executes subclass behavior."
  },
  {
    skill: "java",
    company: "Ellucian",
    question: "What are constructors in Java?",
    idealAnswer: "Constructors are special methods with the same name as class, called when object is created. They initialize object state. Types: default (provided if none defined), parameterized (accept arguments), copy (creates copy of another object). Constructors have no return type and are called using 'new' keyword."
  },
  {
    skill: "java",
    company: "Ellucian",
    question: "What are static functions in Java?",
    idealAnswer: "Static functions belong to class, not instances. They can be called using ClassName.methodName() without creating objects. Cannot access non-static members directly. Used for utility methods (Math.sqrt()), factory methods, and singleton pattern. Static methods can be overloaded but not overridden."
  },
  {
    skill: "java",
    company: "Ellucian",
    question: "What are the types of inheritance in Java?",
    idealAnswer: "Java supports single inheritance (one parent class), multilevel inheritance (ClassA → ClassB → ClassC), and hierarchical inheritance (one parent, multiple children). Java does NOT support multiple inheritance of classes (diamond problem) but supports multiple inheritance of interfaces using 'implements' with multiple interfaces."
  },
  {
    skill: "java",
    company: "Ellucian",
    question: "How does exception handling work in applications?",
    idealAnswer: "Exception handling uses try-catch-finally blocks. try contains code that may throw exception, catch handles specific exception types (IOException, SQLException, etc.), finally always executes. Using throws keyword declares exceptions. Custom exceptions extend Exception or RuntimeException. Handles errors gracefully without crashing application."
  },

  // ========== SQL/MYSQL (17 questions) ==========
  {
    skill: "sql",
    company: "SAP",
    question: "What are SQL queries?",
    idealAnswer: "SQL queries retrieve and manipulate data from databases. Main types: SELECT (retrieve data), INSERT (add new rows), UPDATE (modify existing data), DELETE (remove rows). Queries can include WHERE for filtering, JOIN for combining tables, GROUP BY for aggregation, ORDER BY for sorting, and LIMIT for restricting rows."
  },
  {
    skill: "sql",
    company: "SAP",
    question: "What are SQL joins?",
    idealAnswer: "SQL joins combine rows from multiple tables based on related columns. Types: INNER JOIN (matching rows), LEFT JOIN (all left rows + matching right), RIGHT JOIN (all right rows + matching left), FULL OUTER JOIN (all rows from both tables), CROSS JOIN (Cartesian product), and SELF JOIN (table joins itself)."
  },
  {
    skill: "sql",
    company: "MAERSK",
    question: "What are SQL window functions?",
    idealAnswer: "Window functions perform calculations across row sets without collapsing rows. Functions include ROW_NUMBER(), RANK(), DENSE_RANK(), LEAD(), LAG(), SUM() OVER(), AVG() OVER(). They use OVER clause for partitioning and ordering. Used for running totals, ranking, moving averages, and accessing previous/next row values."
  },
  {
    skill: "sql",
    company: "MAERSK",
    question: "What is the SQL WHERE clause?",
    idealAnswer: "WHERE clause filters rows based on conditions in SELECT, UPDATE, DELETE statements. It supports operators: =, <>, <, >, <=, >=, BETWEEN, LIKE (pattern matching), IN (multiple values), AND, OR, NOT. WHERE is applied before GROUP BY and HAVING, and cannot contain aggregate functions."
  },
  {
    skill: "sql",
    company: "Cognizant",
    question: "Explain different types of joins in SQL.",
    idealAnswer: "INNER JOIN: returns rows with matching values in both tables. LEFT JOIN: all left table rows, matching right table values. RIGHT JOIN: all right table rows, matching left table values. FULL OUTER JOIN: all rows from both tables. CROSS JOIN: Cartesian product. NATURAL JOIN: joins on columns with same names."
  },
  {
    skill: "sql",
    company: "Cognizant",
    question: "What is the difference between primary key and foreign key?",
    idealAnswer: "Primary key uniquely identifies each row in a table; cannot be NULL, only one per table. Foreign key creates relationship between tables, references primary key of another table; can be NULL, multiple allowed, ensures referential integrity. Primary keys use clustered index, foreign keys use non-clustered index."
  },
  {
    skill: "sql",
    company: "Infosys",
    question: "What is the difference between DBMS and RDBMS?",
    idealAnswer: "DBMS stores data in files, doesn't support relations, no normalization, supports single user, example: XML. RDBMS stores in tables with rows/columns, supports relationships via foreign keys, enforces ACID properties, supports multiple users, examples: MySQL, PostgreSQL, Oracle. RDBMS follows E.F.Codd's 12 rules."
  },
  {
    skill: "sql",
    company: "Infosys",
    question: "What is a database trigger?",
    idealAnswer: "A trigger is stored procedure that automatically executes when a specified event occurs (INSERT, UPDATE, DELETE) on a table. Triggers enforce business rules, audit changes, maintain derived values. Types: BEFORE and AFTER triggers, row-level and statement-level. Cannot commit/rollback inside trigger."
  },
  {
    skill: "sql",
    company: "Ellucian",
    question: "Explain SQL queries related to finding the second highest salary.",
    idealAnswer: "Methods to find second highest salary: 1) Using subquery: SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees). 2) Using LIMIT and OFFSET: SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1. 3) Using window functions: SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1,1."
  },
  {
    skill: "sql",
    company: "Ellucian",
    question: "What is SQL and how is it different from MongoDB?",
    idealAnswer: "SQL is a relational database using tables, predefined schemas, joins, ACID compliance. MongoDB is NoSQL document database using JSON-like documents, dynamic schema, embedded documents instead of joins, eventual consistency. SQL uses SQL language, MongoDB uses JavaScript API. SQL for complex queries, MongoDB for scalability."
  },
  {
    skill: "sql",
    company: "Ellucian",
    question: "Do SQL and MongoDB require schemas? How is data stored in both?",
    idealAnswer: "SQL requires predefined schemas with tables, columns, and data types before inserting data. MongoDB is schema-less, collections can have documents with different fields. SQL stores data in rows and columns. MongoDB stores data in BSON (binary JSON) documents with flexible structure inside collections."
  },
  {
    skill: "sql",
    company: "Cognizant",
    question: "How do you create tables in SQL?",
    idealAnswer: "CREATE TABLE table_name (column1 datatype constraint, column2 datatype constraint, ...). Common datatypes: INT, VARCHAR(n), DATE, DECIMAL. Constraints: PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, DEFAULT. Example: CREATE TABLE employees (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL, salary DECIMAL(10,2));"
  },
  {
    skill: "sql",
    company: "SAP",
    question: "What are DML and DDL commands?",
    idealAnswer: "DDL (Data Definition Language): CREATE, ALTER, DROP, TRUNCATE, RENAME – defines database structure. DML (Data Manipulation Language): SELECT, INSERT, UPDATE, DELETE – manipulates data. DDL autocommits, DML requires commit for persistence. DDL operations are schema-level, DML works with actual data."
  },
  {
    skill: "sql",
    company: "SAP",
    question: "What are ACID properties?",
    idealAnswer: "ACID properties ensure reliable database transactions: Atomicity (all or nothing), Consistency (valid state before/after), Isolation (transactions execute independently), Durability (committed changes persist). These prevent data corruption, maintain integrity, and support concurrent access. Implemented via logging, locking, and recovery mechanisms."
  },
  {
    skill: "sql",
    company: "SAP",
    question: "What are database constraints and indexing?",
    idealAnswer: "Constraints enforce rules: NOT NULL (no empty values), UNIQUE (no duplicates), PRIMARY KEY (unique identifier), FOREIGN KEY (referential integrity), CHECK (custom conditions), DEFAULT (default value). Indexing speeds up queries using B-Trees or hash tables, improves SELECT performance but slows INSERT/UPDATE/DELETE operations."
  },
  {
    skill: "sql",
    company: "SAP",
    question: "Give an example of a LEFT JOIN and write the SQL query for it.",
    idealAnswer: "LEFT JOIN returns all rows from left table, matched rows from right table, NULL where no match. Example: SELECT customers.name, orders.order_date FROM customers LEFT JOIN orders ON customers.id = orders.customer_id. This returns all customers even those without orders, with NULL order_date for those without orders."
  },
  {
    skill: "sql",
    company: "SAP",
    question: "What is the difference between MySQL and MongoDB?",
    idealAnswer: "MySQL is relational SQL database with tables, fixed schema, joins, transactions. MongoDB is NoSQL document database with JSON documents, dynamic schema, embedded data, horizontal scaling. MySQL uses SQL, MongoDB uses JavaScript API. MySQL for complex queries/ACID, MongoDB for scalability/flexibility/speed."
  },

  // ========== MONGODB (3 questions) ==========
  {
    skill: "mongodb",
    company: "SAP",
    question: "What is the difference between MySQL and MongoDB?",
    idealAnswer: "MySQL is relational SQL database with tables, fixed schema, supports joins, ACID compliant. MongoDB is NoSQL document database with JSON-like documents, dynamic schema, embedded documents, horizontal scaling. MySQL uses SQL query language, MongoDB uses JavaScript API. Choose MySQL for complex queries, MongoDB for scalability and flexible data models."
  },
  {
    skill: "mongodb",
    company: "Quinbay Technologies",
    question: "Explain DBMS concepts related to SQL and NoSQL databases.",
    idealAnswer: "SQL databases use relational model with tables, predefined schemas, normalization, ACID properties. NoSQL databases use non-relational models: document (MongoDB), key-value (Redis), column-family (Cassandra), graph (Neo4j). NoSQL offers horizontal scaling, flexible schemas, eventual consistency, better for big data and real-time applications."
  },
  {
    skill: "mongodb",
    company: "Ellucian",
    question: "Does MongoDB require a schema? How is data stored in MongoDB?",
    idealAnswer: "MongoDB is schema-less – collections don't require predefined schemas. Documents in same collection can have different fields. Data stored in BSON (binary JSON) format with key-value pairs. MongoDB uses dynamic schema allowing flexible data structures, embedded documents for related data, and references for relationships between collections."
  },

  // ========== MACHINE LEARNING (7 questions) ==========
  {
    skill: "ml_ai",
    company: "SAP",
    question: "What is machine learning?",
    idealAnswer: "Machine learning is subset of AI that enables systems to learn from data without explicit programming. It uses algorithms to identify patterns, make predictions, and improve performance over time. Types: supervised (labeled data), unsupervised (unlabeled data), reinforcement (reward-based). Applications: fraud detection, image recognition, recommendations."
  },
  {
    skill: "ml_ai",
    company: "SAP",
    question: "What is supervised learning?",
    idealAnswer: "Supervised learning uses labeled training data with input-output pairs to learn mapping function. Algorithms learn from examples to predict output for new inputs. Examples: classification (spam detection, image classification), regression (price prediction, temperature forecasting). Common algorithms: Linear Regression, Decision Trees, Random Forest, SVM."
  },
  {
    skill: "ml_ai",
    company: "SAP",
    question: "What is unsupervised learning?",
    idealAnswer: "Unsupervised learning works with unlabeled data, finding hidden patterns and structures without predefined outputs. Types: clustering (K-Means, hierarchical) for grouping similar data, dimensionality reduction (PCA) for feature reduction, association (Apriori) for finding relationships. Applications: customer segmentation, anomaly detection."
  },
  {
    skill: "ml_ai",
    company: "SAP",
    question: "What is reinforcement learning?",
    idealAnswer: "Reinforcement learning trains agents through interaction with environment: actions receive rewards (positive/negative). Goal is maximizing cumulative reward through policy learning. Key concepts: state, action, reward, policy, value function. Examples: game playing (AlphaGo), robotics, autonomous driving, resource management."
  },
  {
    skill: "ml_ai",
    company: "SAP",
    question: "Give examples of supervised and unsupervised learning algorithms.",
    idealAnswer: "Supervised: Linear Regression (predicting house prices), Logistic Regression (binary classification), Decision Trees, Random Forest, SVM, KNN, Neural Networks. Unsupervised: K-Means Clustering (customer segmentation), Hierarchical Clustering, PCA (dimension reduction), DBSCAN, t-SNE, Apriori (association rules)."
  },
  {
    skill: "ml_ai",
    company: "SAP",
    question: "Is KNN a supervised or unsupervised learning algorithm?",
    idealAnswer: "K-Nearest Neighbors (KNN) is a supervised learning algorithm used for both classification and regression. It requires labeled training data. The algorithm predicts based on majority vote (classification) or average (regression) of K nearest neighbors using distance metrics like Euclidean or Manhattan distance. Simple but computationally expensive for large datasets."
  },
  {
    skill: "ml_ai",
    company: "Quinbay Technologies",
    question: "Explain ML-based concepts related to projects.",
    idealAnswer: "ML project concepts include: data collection/preprocessing (cleaning, normalization, feature engineering), model selection (algorithms based on problem type), training/testing split (80-20 or cross-validation), hyperparameter tuning (GridSearch, RandomSearch), evaluation metrics (accuracy, precision, recall, F1, RMSE), and deployment (API, monitoring)."
  },

  // ========== CSS (2 questions) ==========
  {
    skill: "css",
    company: "Ellucian",
    question: "What are the basic concepts of CSS?",
    idealAnswer: "CSS basics include selectors (class, id, element, descendant), properties (color, margin, padding), values, box model (margin, border, padding, content), display properties (block, inline, flex, grid), positioning (relative, absolute, fixed, sticky), and responsive design with media queries."
  },
  {
    skill: "html",
    company: "Ellucian",
    question: "What are the basic concepts of HTML?",
    idealAnswer: "HTML basics include elements (div, p, h1-h6), attributes (id, class, src, href), tags (opening and closing), semantic elements (header, nav, section, article), forms (input, button, select), tables, lists (ul, ol), and document structure (html, head, body)."
  },

  // ========== MORE QUESTIONS FROM YOUR LIST ==========
  {
    skill: "nodejs",
    company: "Ellucian",
    question: "What are the basics to intermediate concepts of Node.js?",
    idealAnswer: "Node.js basics: event-driven architecture, non-blocking I/O, single-threaded event loop, npm package manager, modules (require/module.exports). Intermediate: streams and buffers, child processes, clustering for multi-core, Express.js framework, middleware, error handling, environment variables, security best practices, WebSocket integration, and deployment."
  },
  {
    skill: "nodejs",
    company: "Ellucian",
    question: "What is the history and progress of Node.js?",
    idealAnswer: "Node.js created by Ryan Dahl in 2009 using Chrome's V8 engine. npm introduced 2010. Major versions: v0.x (2010-2014), v4.x (ECMAScript 2015), v8.x (2017) with async/await, v12.x (2019) with ES modules, v14.x (2020), v16.x (2021), v18.x (2022). Now widely used for APIs, microservices, real-time apps."
  },
  {
    skill: "nodejs",
    company: "Ellucian",
    question: "What is middleware in Node.js applications?",
    idealAnswer: "Middleware in Node.js (Express) are functions executed during request-response cycle with access to req/res objects. They can modify request/response, end cycle, or call next(). Common: body-parser, cors, morgan (logging), authentication, compression, session management. Middleware order matters, defined using app.use()."
  },
  {
    skill: "cloud",
    company: "Ellucian",
    question: "What are AWS cloud concepts?",
    idealAnswer: "AWS cloud concepts: EC2 (virtual servers), S3 (object storage), RDS (managed databases), Lambda (serverless functions), VPC (virtual network), IAM (access management), CloudFront (CDN), Route53 (DNS), CloudFormation (infrastructure as code), Auto Scaling, Load Balancing, and pay-as-you-go pricing."
  },
  {
    skill: "cloud",
    company: "Infosys",
    question: "Explain cloud technology concepts in AWS.",
    idealAnswer: "AWS cloud concepts: Infrastructure as a Service (EC2, VPC), Platform as a Service (Elastic Beanstalk), Software as a Service (WorkMail). Key services: compute (EC2, Lambda), storage (S3, EBS), databases (RDS, DynamoDB), networking (Route53, CloudFront), security (IAM, Cognito), monitoring (CloudWatch)."
  },
  {
    skill: "docker",
    company: "Ellucian",
    question: "Why is Docker considered lightweight?",
    idealAnswer: "Docker shares host OS kernel, no guest OS per container, unlike VMs. Containers package only application and dependencies, reducing size. Docker uses layered file system (UnionFS) for efficient storage. Containers start in seconds (vs minutes for VMs), use less memory, and support higher density on same hardware."
  },
  {
    skill: "c",
    company: "SAP",
    question: "Which language executes differently in terms of interpretability and compilability between Java, Python, and C?",
    idealAnswer: "C is compiled directly to machine code. Java is compiled to bytecode then JIT-compiled by JVM. Python is interpreted line by line. Python is the slowest due to interpretation, C is fastest, Java is intermediate. Python uses dynamic typing, Java/C use static typing."
  },
  {
    skill: "c",
    company: "Ellucian",
    question: "What are the basics of C programming?",
    idealAnswer: "C basics include: variables (int, char, float), data types, operators, control flow (if, for, while, switch), functions (return type, parameters), arrays, pointers (memory addresses), structures, file I/O (fopen, fread), dynamic memory allocation (malloc, free), and preprocessor directives (#include, #define)."
  },
  {
    skill: "c",
    company: "Cognizant",
    question: "What is the difference between C and C++?",
    idealAnswer: "C is procedural, C++ is object-oriented with classes and inheritance. C++ supports function overloading, operator overloading, references, exceptions, templates, and namespaces. C has malloc/free, C++ has new/delete. C++ has Standard Template Library (STL) for containers and algorithms. C is subset of C++, but not fully compatible."
  },
  {
    skill: "git",
    company: "Placement 2024-25",
    question: "What is Git?",
    idealAnswer: "Git is distributed version control system for tracking code changes. Features: local repository, branching and merging, staging area, commit history, distributed architecture (every developer has full copy). Commands: git init, git add, git commit, git push, git pull, git clone, git branch, git merge."
  },
  {
    skill: "git",
    company: "Placement 2024-25",
    question: "What is the difference between Git and GitHub?",
    idealAnswer: "Git is version control software installed locally. GitHub is cloud-based hosting service for Git repositories, adding collaboration features (pull requests, issues, actions, wikis, project boards). Git works locally without internet, GitHub requires internet for remote operations. Alternatives: GitLab, Bitbucket, Azure Repos."
  },
  {
    skill: "git",
    company: "Placement 2024-25",
    question: "What are Git commands used for branching and merging?",
    idealAnswer: "Branch commands: git branch (list branches), git branch <name> (create), git checkout <name> (switch), git checkout -b <name> (create and switch), git branch -d <name> (delete). Merge commands: git merge <branch> (merge into current branch), resolve conflicts manually, git merge --abort (cancel). Rebase: git rebase <branch> for linear history."
  },
  {
    skill: "github",
    company: "Placement 2024-25",
    question: "What is GitHub?",
    idealAnswer: "GitHub is web-based hosting platform for Git repositories. Features: repository hosting, pull request workflow, code review, issue tracking, project management, GitHub Actions CI/CD, GitHub Pages hosting, discussions, wikis. Free for public repositories, paid for private repos with advanced features."
  },
  {
    skill: "github",
    company: "Placement 2024-25",
    question: "How do pull requests work in GitHub?",
    idealAnswer: "Pull request workflow: 1) Fork or branch repository, 2) Make changes, 3) Push to remote, 4) Create PR via GitHub UI, 5) Review code (comments, suggestions), 6) Request changes or approve, 7) Merge into target branch (merge commit, squash, or rebase), 8) Delete source branch optional. Enables code review before merging."
  },
  {
    skill: "postgresql",
    company: "Placement 2024-25",
    question: "What is normalization in PostgreSQL databases?",
    idealAnswer: "Normalization organizes database to reduce data redundancy and improve integrity. Normal forms: 1NF (atomic values, no repeating groups), 2NF (1NF + no partial dependencies), 3NF (2NF + no transitive dependencies), BCNF (stronger 3NF). Denormalization sometimes used for performance in read-heavy applications."
  },
  {
    skill: "postgresql",
    company: "Placement 2024-25",
    question: "Explain primary key and foreign key constraints.",
    idealAnswer: "Primary key uniquely identifies row: NOT NULL, UNIQUE, only one per table. Foreign key references primary key of another table: ensures referential integrity, can be NULL, multiple allowed, prevents orphaned records. CREATE TABLE orders (id INT PRIMARY KEY, customer_id INT REFERENCES customers(id) ON DELETE CASCADE)."
  },
  {
    skill: "firebase",
    company: "Placement 2024-25",
    question: "What is Firebase?",
    idealAnswer: "Firebase is Google's Backend-as-a-Service (BaaS) platform. Services: Authentication (email, Google, Facebook), Firestore/Firebase Realtime Database (NoSQL), Cloud Functions (serverless), Hosting, Cloud Storage, Cloud Messaging (push notifications), Analytics, Remote Config, Crashlytics. Simplifies app development without managing backend servers."
  },
  {
    skill: "firebase",
    company: "Placement 2024-25",
    question: "What are Firebase authentication services?",
    idealAnswer: "Firebase Authentication provides: email/password authentication, OAuth providers (Google, Facebook, Twitter, GitHub), phone number authentication (SMS verification), anonymous authentication, custom token integration. Features: user management dashboard, email verification, password reset, multi-factor authentication, integration with Security Rules for access control."
  },
  {
    skill: "dsa",
    company: "Infosys",
    question: "Explain Bellman-Ford algorithm.",
    idealAnswer: "Bellman-Ford algorithm finds shortest paths from source to all vertices in weighted graph, handling negative edge weights. Steps: 1) Initialize distances to infinity, source 0, 2) Relax all edges (V-1 times), 3) Check negative cycles by trying relaxation again. Complexity O(V×E). Detects negative cycles. Used in routing protocols where Dijkstra fails."
  },
  {
    skill: "dsa",
    company: "SAP",
    question: "What is the difference between Tree and Graph?",
    idealAnswer: "Tree is a connected acyclic graph with N nodes and N-1 edges, single root, hierarchical structure, directed from root to leaves. Graph can have cycles, multiple possible paths, no root, can be directed or undirected. Every tree is a graph, not all graphs are trees. Tree has unique path between nodes, graph may have multiple paths."
  },
  {
    skill: "dsa",
    company: "SAP",
    question: "What are DFS and BFS algorithms?",
    idealAnswer: "DFS (Depth-First Search): explores depth-first using stack (recursion), memory O(height), useful for topological sort, detecting cycles, pathfinding in puzzles. BFS (Breadth-First Search): explores level-by-level using queue, memory O(width), finds shortest path in unweighted graph, used for nearest neighbor, web crawling. Both time O(V+E)."
  },
  {
    skill: "problem_solving",
    company: "Ellucian",
    question: "Explain hashing and encryption concepts.",
    idealAnswer: "Hashing is one-way function producing fixed-size output (hash). Cannot be reversed to original. Used for password storage (bcrypt, SHA-256), data integrity checks, hash tables. Encryption is reversible using key: symmetric (AES) uses same key, asymmetric (RSA) uses public/private key pair. Used for data confidentiality, secure communication."
  },
  {
    skill: "security",
    company: "Ellucian",
    question: "What is authentication in web applications?",
    idealAnswer: "Authentication verifies user identity. Methods: username/password, OAuth (Google, Facebook), JWT tokens, session cookies, biometrics, SMS OTP, passkeys. Implementation: login form, credential validation, session management, remember me, password hashing, MFA. Frameworks: Passport.js, Spring Security, Django Auth, Firebase Auth."
  },
  {
    skill: "security",
    company: "Ellucian",
    question: "How do you handle cookies and sessions?",
    idealAnswer: "Cookies stored on client (size 4KB), automatically sent with requests. Sessions stored on server with session ID in cookie. Implementation: Set-Cookie header with options (HttpOnly, Secure, SameSite, Max-Age), session middleware (express-session, cookie-parser). Cookies for preferences, sessions for login state, JWT for stateless authentication."
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log('Cleared existing quizzes');
    
    // Insert all questions
    await Quiz.insertMany(allQuestionsWithAnswers);
    console.log(` Seeded ${allQuestionsWithAnswers.length} questions with ideal answers`);
    
    process.exit();
  } catch (error) {
    console.error('Error seeding:', error);
    process.exit(1);
  }
}

seed();