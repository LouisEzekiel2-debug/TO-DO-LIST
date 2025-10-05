const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks when the page loads
window.addEventListener("load", loadTasks);

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = input.value.trim();
  if (taskText === "") return;

  const task = { text: taskText, completed: false };
  addTaskToDOM(task);
  saveTask(task);
  input.value = "";
}

// Add task to the page
function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task.text;

  if (task.completed) li.classList.add("completed");

  // Mark as completed on click
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateTaskStatus(task.text, li.classList.contains("completed"));
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("deleteBtn");
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent marking as complete
    li.remove();
    deleteTask(task.text);
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Save new task
function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load all saved tasks
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(addTaskToDOM);
}

// Get tasks from local storage
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Update task completion status
function updateTaskStatus(text, completed) {
  const tasks = getTasks();
  const updated = tasks.map(t =>
    t.text === text ? { ...t, completed } : t
  );
  localStorage.setItem("tasks", JSON.stringify(updated));
}

// Delete a task
function deleteTask(text) {
  const tasks = getTasks();
  const filtered = tasks.filter(t => t.text !== text);
  localStorage.setItem("tasks", JSON.stringify(filtered));
}
// Clear all tasks
const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener("click", clearAllTasks);

function clearAllTasks() {
  if (confirm("Are you sure you want to clear all tasks?")) {
    localStorage.removeItem("tasks");
    taskList.innerHTML = "";
  }
}// DARK MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");

// Load saved theme on page load
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
// DATE & TIME DISPLAY
function updateDateTime() {
    const now = new Date();
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    };
    document.getElementById("dateTime").textContent = now.toLocaleString('en-US', options);
  }
  
  // Update every second
  setInterval(updateDateTime, 1000);
  updateDateTime();