const STORAGE_KEY = "my_todo_tasks_v1";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.isDone ? "done" : ""}`;
    li.dataset.id = task.id;

    const titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    titleSpan.textContent = task.title;

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn-done";
    doneBtn.textContent = task.isDone ? "إلغاء الإنجاز" : "تم";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "تعديل";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "حذف";

    actionsDiv.append(doneBtn, editBtn, deleteBtn);
    li.append(titleSpan, actionsDiv);
    taskList.appendChild(li);
  });
}

renderTasks();
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) {
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    title: title,
    isDone: false,
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
});
taskList.addEventListener("click", (event) => {
  const target = event.target;
  const taskItem = target.closest(".task-item");
  if (!taskItem) return;

  const taskId = Number(taskItem.dataset.id);
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;

  if (target.classList.contains("btn-done")) {
    task.isDone = !task.isDone;
    saveTasks();
    renderTasks();
  }
// تعديل  U
  if (target.classList.contains("btn-edit")) {
    const updatedTitle = prompt("عدّلي نص المهمة:", task.title);
    if (updatedTitle === null) return;

    const cleanTitle = updatedTitle.trim();
    if (!cleanTitle) return;

    task.title = cleanTitle;
    saveTasks();
    renderTasks();
  }

  // D حذف 
  if (target.classList.contains("btn-delete")) {
    tasks = tasks.filter((item) => item.id !== taskId);
    saveTasks();
    renderTasks();
  }
});

