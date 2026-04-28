const API = "http://localhost:5000/tasks";

// ADD TASK
async function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();

  if (!title) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTasks();
}

// LOAD TASKS
async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? "completed" : ""}">
        ${task.title}
      </span>
      <div class="actions">
        <button onclick="completeTask('${task._id}')">✔</button>
        <button onclick="deleteTask('${task._id}')">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// COMPLETE TASK
async function completeTask(id) {
  await fetch(`${API}/${id}`, { method: "PUT" });
  loadTasks();
}

// DELETE TASK
async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

// INITIAL LOAD
loadTasks();