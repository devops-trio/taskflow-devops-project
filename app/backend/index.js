const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'taskflow-backend',
    timestamp: new Date().toISOString(),
  });
});

// In-memory tasks list
let tasks = [];

// List tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Create task
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }
  const task = { id: tasks.length + 1, title, completed: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.listen(PORT, () => {
  console.log(`TaskFlow backend listening on port ${PORT}`);
});

