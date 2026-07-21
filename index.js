const express = require('express');
const swaggerUi = require('swagger-ui-express');
const Database = require('better-sqlite3');
const openapiDocument = require('./openapi.json');

const app = express();
app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));
const port = 3000;

// --- STAGE 0: DATABASE INITIALIZATION ---
const db = new Database('tasks.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  );
`);

const { count } = db.prepare('SELECT COUNT(*) AS count FROM tasks').get();

if (count === 0) {
  const insertSeed = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');
  insertSeed.run('Learn Express', 0);
  insertSeed.run('Build an API', 0);
  insertSeed.run('Test with Postman', 1);
  console.log('Seeded 3 initial tasks.');
}

// --- STAGE 1: READ ENDPOINTS (SQL) ---
app.get('/', (req, res) => {
  res.json({ name: "Task API", version: "1.0", endpoints: ["/tasks"] });
});

app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

// GET all tasks directly from SQLite
app.get('/tasks', (req, res) => {
  const stmt = db.prepare('SELECT * FROM tasks');
  const allTasks = stmt.all();
  
  const formattedTasks = allTasks.map(task => ({
    ...task,
    done: task.done === 1
  }));
  
  res.json(formattedTasks);
});

// GET single task by ID directly from SQLite
app.get('/tasks/:id', (req, res) => {
  const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  const task = stmt.get(req.params.id);

  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }

  task.done = task.done === 1;
  res.json(task);
});

// --- TEMPORARY ARRAY FOR UNMIGRATED ROUTES ---
// (We will replace these with SQL in Stages 2 and 3)
let tasks = [
  { id: 1, title: "Learn Express", done: false },
  { id: 2, title: "Build an API", done: false },
  { id: 3, title: "Test with Postman", done: true }
];
let nextId = 4;

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  
  // Validation remains exactly the same
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  // Use a parameterized query to safely insert the new task
  const stmt = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');
  
  // Run the query (0 represents false in SQLite)
  const info = stmt.run(title, 0);

  // Construct the response object using the auto-generated ID from the database
  const newTask = { 
    id: info.lastInsertRowid, 
    title: title, 
    done: false 
  };
  
  res.status(201).json(newTask);
});
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  const { title, done } = req.body;
  if (title === "" || (title === undefined && done === undefined)) {
      return res.status(400).json({ error: "Invalid body" });
  }

  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;

  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) return res.status(404).json({ error: "Task not found" });

  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

// Start Server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});