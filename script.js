const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const addBtn = document.getElementById("addBtn");
const clearCompletedBtn = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filters button");
const dateEl = document.getElementById("date");
const clockEl = document.getElementById("clock");

let currentFilter = "all";

/* ---------- Date & Real-Time Clock ---------- */
dateEl.textContent = new Date().toDateString();

setInterval(() => {
  clockEl.textContent = new Date().toLocaleTimeString();
}, 1000);

/* ---------- Storage ---------- */
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------- Render ---------- */
function renderTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();

  tasks.forEach(task => {
    if (currentFilter === "active" && task.completed) return;
    if (currentFilter === "completed" && !task.completed) return;

    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks(tasks);
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      const updated = tasks.filter(t => t.id !== task.id);
      saveTasks(updated);
      renderTasks();
    });

    li.append(checkbox, span, delBtn);
    taskList.appendChild(li);
  });

  updateCount();
}

function updateCount() {
  const tasks = getTasks();
  const active = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${active} tasks left`;
}

/* ---------- Actions ---------- */
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const tasks = getTasks();
  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

clearCompletedBtn.addEventListener("click", () => {
  const tasks = getTasks().filter(t => !t.completed);
  saveTasks(tasks);
  renderTasks();
});

/* ---------- Filters ---------- */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

/* ---------- Init ---------- */
renderTasks();
