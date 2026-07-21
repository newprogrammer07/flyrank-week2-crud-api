const express = require('express');
const swaggerUi = require('swagger-ui-express');
const Database = require('better-sqlite3');
const openapiDocument = require('./openapi.json');

const app = express();
const port = 3000;

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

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
// ----------------------------------------

app.get('/', (req, res) => {
  res.json({ name: "Task API", version: "1.0", endpoints: ["/tasks"] });
});

app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

// Port listener
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});