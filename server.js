const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let todos = [];

// GET all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// ADD todo
app.post("/todos", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ message: "Task required" });
  }

  const newTodo = {
    id: Date.now(),
    task,
    completed: false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// TOGGLE todo
app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Not found" });
  }

  todo.completed = !todo.completed;
  res.json(todo);
});

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  todos = todos.filter(t => t.id !== id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});