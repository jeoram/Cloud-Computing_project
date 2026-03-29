const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (no database needed)
let todos = [
  { id: 1, title: "Rendre le devoir", completed: false, createdAt: new Date().toISOString() },
  { id: 2, title: "Déployer sur AWS", completed: false, createdAt: new Date().toISOString() },
];
let nextId = 3;

// GET /api/todos — get all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// POST /api/todos — create a todo
app.post("/api/todos", (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }
  const todo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  res.status(201).json(todo);
});

// PUT /api/todos/:id — update a todo
app.put("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  todos[index] = { ...todos[index], ...req.body };
  res.json(todos[index]);
});

// DELETE /api/todos/:id — delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  todos.splice(index, 1);
  res.status(204).send();
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`📋 API endpoints:`);
  console.log(`   GET    /api/todos`);
  console.log(`   POST   /api/todos`);
  console.log(`   PUT    /api/todos/:id`);
  console.log(`   DELETE /api/todos/:id`);
});
