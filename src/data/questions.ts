import type { FlashcardQuestion } from '../types'

const easyContent = [
  {
    question:
      'What is backend development, and how does it differ from frontend development?',
    answer:
      'Backend development builds server-side logic, databases, and APIs that process data and enforce rules. Frontend development handles the user interface and runs mainly in the browser; backend runs on the server and powers what the user cannot see directly.',
  },
  {
    question: 'What does the acronym PHP stand for?',
    answer:
      'PHP originally stood for Personal Home Page; it now stands for PHP: Hypertext Preprocessor (a recursive acronym).',
  },
  {
    question:
      'Where does PHP code execute: on the client’s browser or on the web server?',
    answer:
      'PHP executes on the web server. The browser only receives the HTML/output the server sends after PHP runs.',
  },
  {
    question: 'What symbol is used to declare a variable in PHP?',
    answer: 'Variables in PHP are declared with a dollar sign ($), for example $name.',
  },
  {
    question: 'What is a PHP array?',
    answer:
      'A PHP array is a variable that holds multiple values under one name, accessible by index or key.',
  },
  {
    question:
      'What is the difference between an indexed array and an associative array in PHP?',
    answer:
      'An indexed array uses numeric keys (0, 1, 2…). An associative array uses named string keys (e.g. "name" => "John").',
  },
  {
    question: 'What is the main purpose of an HTML form in a web application?',
    answer:
      'An HTML form collects user input and sends it to the server for processing (login, registration, search, etc.).',
  },
  {
    question:
      'What are the two most commonly used HTTP request methods for form processing?',
    answer: 'GET and POST.',
  },
  {
    question: 'What is server-side validation?',
    answer:
      'Server-side validation checks user input on the server before saving or using it, so invalid or malicious data cannot bypass client checks.',
  },
  {
    question: 'What is a web cookie?',
    answer:
      'A cookie is a small piece of data stored in the user’s browser and sent with requests, often used for preferences or session identifiers.',
  },
  {
    question: 'What is a server session?',
    answer:
      'A session is server-side storage tied to a user visit, identified by a session ID, used to remember login state or temporary data across pages.',
  },
  {
    question: 'What does the acronym CRUD stand for in database development?',
    answer: 'Create, Read, Update, Delete.',
  },
  {
    question: 'What is MySQL?',
    answer:
      'MySQL is a relational database management system (RDBMS) used to store and query structured data in tables.',
  },
  {
    question: 'What is a Primary Key in a relational database table?',
    answer:
      'A primary key uniquely identifies each row in a table; no two rows can share the same primary key value.',
  },
  {
    question: 'Which SQL command is used to fetch data from a database table?',
    answer: 'SELECT.',
  },
  {
    question: 'Which SQL command is used to add new records to a table?',
    answer: 'INSERT.',
  },
  {
    question: 'What is a Foreign Key?',
    answer:
      'A foreign key is a column that references the primary key of another table, linking related records (e.g. order.user_id → users.id).',
  },
  {
    question:
      'What is the fundamental difference between authentication and authorization?',
    answer:
      'Authentication verifies who you are (login). Authorization determines what you are allowed to do or access after identity is known.',
  },
  {
    question: 'Why do database tables use data types (like INT, VARCHAR, DATE)?',
    answer:
      'Data types enforce valid storage format, improve efficiency, enable proper comparisons, and help prevent invalid data.',
  },
  {
    question:
      'Why must PHP connect to a database like MySQL in a dynamic website?',
    answer:
      'Dynamic sites need to read, insert, update, and delete live data (users, posts, orders). PHP connects to MySQL to run SQL and persist data beyond a single page load.',
  },
]

const mediumContent = [
  {
    question:
      'What is the main difference between the GET and POST methods when submitting sensitive form data?',
    answer:
      'GET appends data to the URL (visible in history/logs); POST sends data in the request body, which is better for passwords and sensitive fields.',
  },
  {
    question:
      'Why is server-side validation strictly required even if client-side validation (HTML5/JavaScript) is already implemented?',
    answer:
      'Client-side validation can be bypassed (disabled JS, forged requests). Only server-side validation reliably protects data and security.',
  },
  {
    question:
      'Where is session data stored compared to cookie data, and which one is generally more secure for sensitive information?',
    answer:
      'Session data is stored on the server; only a session ID cookie may be sent to the browser. Cookies store data in the browser. Server sessions are generally more secure for sensitive data because critical values stay off the client.',
  },
  {
    question:
      'What is the structural difference between an INSERT statement and an UPDATE statement in SQL?',
    answer:
      'INSERT adds new rows to a table. UPDATE modifies existing rows, usually with a WHERE clause to target specific records.',
  },
  {
    question:
      'Why do we use relational databases instead of storing all application data in simple text files?',
    answer:
      'Relational databases provide structured tables, relationships, concurrent access, querying (SQL), integrity constraints, and scalability—text files lack these and are error-prone for multi-user apps.',
  },
  {
    question:
      'What is the consequence of running a DELETE FROM users; query without a WHERE clause?',
    answer:
      'It deletes every row in the users table—a catastrophic loss of all user records if not backed up.',
  },
  {
    question: 'Why should user passwords never be saved in plain text inside a database?',
    answer:
      'If the database is leaked, attackers get usable passwords immediately. Passwords should be hashed (and salted) so stored values cannot be reversed to plain text.',
  },
  {
    question:
      'How does a server use a session ID to identify a specific user across multiple web page requests?',
    answer:
      'The server creates a session and sends a session ID (often in a cookie). On each request, PHP reads that ID, loads the matching session file/data on the server, and retrieves stored user state.',
  },
  {
    question:
      'Can you give an example of a One-to-Many relationship between two database tables?',
    answer:
      'One customer, many orders: customers.id is the primary key; orders.customer_id is a foreign key—one customer row links to many order rows.',
  },
  {
    question:
      'Why is proper error handling important when attempting to connect PHP to a MySQL database?',
    answer:
      'Failed connections or queries should be handled gracefully—log errors for developers, show safe messages to users, and avoid exposing credentials or SQL details that aid attackers.',
  },
]

const hardContent = [
  {
    question:
      'Walk through the conceptual step-by-step process of what happens on the backend from the moment a user clicks "Log In" to when they view their private dashboard.',
    answer:
      'Browser POSTs credentials → server validates input → PHP checks username/password against DB (hashed compare) → on success, session stores user id/role → session ID sent to browser → redirect to dashboard → dashboard script reads session, confirms login, queries user-specific data, returns private page.',
  },
  {
    question:
      'What is SQL Injection, and conceptually, how do backend developers prevent user input from manipulating SQL queries?',
    answer:
      'SQL injection is when crafted input changes SQL logic (e.g. \' OR 1=1--). Prevent with prepared statements/parameterized queries, escaping, input validation, and least-privilege DB accounts—never concatenate raw user input into SQL.',
  },
  {
    question:
      'If a user closes their web browser and reopens it later, how can a website "remember" who they are or restore their shopping cart session?',
    answer:
      'Persistent login: long-lived cookie token or session cookie with server-side session data (or DB-stored session/cart). On return, browser sends cookie → server validates token/session ID → reloads user identity or cart from server storage.',
  },
  {
    question:
      'How do authentication and authorization work together when a logged-in standard user attempts to access an /admin page?',
    answer:
      'Authentication confirms they are logged in (valid session). Authorization checks their role/permissions; a standard user fails the admin check and is denied (403/redirect) even though they are authenticated.',
  },
  {
    question:
      'Why is it dangerous to place dynamic, raw user input directly into an SQL string, and what feature (such as prepared statements) solves this issue?',
    answer:
      'Raw input can alter SQL structure (injection). Prepared statements bind user values separately from the query template so input is treated as data only, not executable SQL.',
  },
]

const easySlots = [
  34, 5, 40, 12, 28, 41, 21, 31, 42, 25, 1, 20, 36, 3, 27, 11, 8, 15, 29,
  32,
]
const mediumSlots = [39, 30, 24, 4, 23, 16, 18, 38, 37, 13]
const hardSlots = [35, 14, 26, 7, 43]

const bonusCards: Record<
  number,
  Pick<FlashcardQuestion, 'difficulty' | 'question' | 'answer' | 'bonus'>
> = {
  2: {
    difficulty: 'easy',
    bonus: true,
    question: 'You are fucking lucky!',
    answer: '',
  },
  6: {
    difficulty: 'easy',
    bonus: true,
    question:
      'The oral gods took mercy on your worthless soul. Swallow your relief and drag your useless ass out of here.',
    answer: '',
  },
  9: {
    difficulty: 'easy',
    bonus: true,
    question:
      'Zero questions asked, which is fantastic considering you didn\'t have a single intelligent answer ready. Take the free pass and shut up.',
    answer: '',
  },
  10: {
    difficulty: 'easy',
    bonus: true,
    question:
      'Lucky draw! Not like your lazy ass actually prepped for this anyway.',
    answer: '',
  },
  17: {
    difficulty: 'medium',
    bonus: true,
    question:
      'the universe took one look at your pathetic face and took pity. No oral for you today, dodge artist.',
    answer: '',
  },
  19: {
    difficulty: 'medium',
    bonus: true,
    question:
      'Thickest plot armor in history. How a side-character like you survived this is a medical anomaly. Get out of here and touch grass.',
    answer: '',
  },
  22: {
    difficulty: 'medium',
    bonus: true,
    question:
      'Certified horseshoe-up-the-ass bastard. No oral today—now scramble before someone notices the mistake and calls you back up.',
    answer: '',
  },
  33: {
    difficulty: 'hard',
    bonus: true,
    question:
      'You just glitched the entire matrix, you lucky bastard. God clearly plays favorites, and it makes zero sense that it\'s you.',
    answer: '',
  },
  44: {
    difficulty: 'hard',
    bonus: true,
    question:
      'Statistically, your dumb ass should have been utterly destroyed. Go celebrate your totally unearned, mathematically offensive miracle.',
    answer: '',
  },
  45: {
    difficulty: 'hard',
    bonus: true,
    question:
      'so you chooses the Last card and your talentless ass pulls it off again? Absolutely infuriating. Piss off and go enjoy your win, you bastard.',
    answer: '',
  },
}

function buildQuestionMap(): Map<number, FlashcardQuestion> {
  const map = new Map<number, FlashcardQuestion>()

  easySlots.forEach((id, index) => {
    map.set(id, {
      id,
      difficulty: 'easy',
      ...easyContent[index],
    })
  })

  mediumSlots.forEach((id, index) => {
    map.set(id, {
      id,
      difficulty: 'medium',
      ...mediumContent[index],
    })
  })

  hardSlots.forEach((id, index) => {
    map.set(id, {
      id,
      difficulty: 'hard',
      ...hardContent[index],
    })
  })

  Object.entries(bonusCards).forEach(([id, card]) => {
    map.set(Number(id), { id: Number(id), ...card })
  })

  return map
}

const questionMap = buildQuestionMap()

export const QUESTIONS: FlashcardQuestion[] = Array.from(
  { length: 45 },
  (_, index) => {
    const id = index + 1
    const question = questionMap.get(id)
    if (!question) {
      throw new Error(`Missing flashcard definition for id ${id}`)
    }
    return question
  },
)
