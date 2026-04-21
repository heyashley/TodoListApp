const API = "/todos";

// Load todos
async function fetchTodos() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("todoList");
  list.innerHTML = "";

  data.forEach(todo => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${todo.completed ? "completed" : ""}">
        ${todo.task}
      </span>
      <div>
        <button onclick="toggleTodo(${todo.id})">✔</button>
        <button onclick="deleteTodo(${todo.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Add todo
async function addTodo() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();

  if (!task) {
    alert("Enter task");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ task })
  });

  input.value = "";
  fetchTodos();
}

// Toggle
async function toggleTodo(id) {
  await fetch(`${API}/${id}`, {
    method: "PUT"
  });

  fetchTodos();
}

// Delete
async function deleteTodo(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchTodos();
}

// Initial load
fetchTodos();