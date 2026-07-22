// We can leave dotenv here, but our repository is currently bypassing it
require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const openapiDocument = require('./openapi.json');
const PostgresTaskRepository = require('./postgresRepository');

const app = express();
app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));
const port = process.env.PORT || 3000;

// Initialize the Postgres repository
const taskRepo = new PostgresTaskRepository();

app.get('/', (req, res) => {
  res.json({ name: "Task API", version: "1.0", endpoints: ["/tasks"] });
});

app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

// GET all tasks
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await taskRepo.getAll();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET single task by ID
app.get('/tasks/:id', async (req, res) => {
  try {
    const task = await taskRepo.getById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: `Task ${req.params.id} not found` });
    }
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST (Create a task)
app.post('/tasks', async (req, res) => {
  const { title } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  try {
    const newTask = await taskRepo.create(title, false);
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// PUT (Update a task)
app.put('/tasks/:id', async (req, res) => {
  const { title, done } = req.body;

  if (title === "" || (title === undefined && done === undefined)) {
    return res.status(400).json({ error: "Invalid body" });
  }

  try {
    const existingTask = await taskRepo.getById(req.params.id);
    if (!existingTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    const newTitle = title !== undefined ? title : existingTask.title;
    const newDone = done !== undefined ? done : existingTask.done;

    const updatedTask = await taskRepo.update(req.params.id, newTitle, newDone);
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE (Remove a task)
app.delete('/tasks/:id', async (req, res) => {
  try {
    const deleted = await taskRepo.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start Server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});