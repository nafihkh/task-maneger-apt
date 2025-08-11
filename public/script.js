const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const statusInput = document.getElementById("status");
const tasksContainer = document.getElementById("tasksContainer");

function loadTasks() {
  fetch("/tasks")
    .then(res => res.json())
    .then(tasks => {
      tasksContainer.innerHTML = "";
      tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task" + (task.status === "completed" ? " completed" : "");
        li.innerHTML = `
           <span class="task-name">${task.title}</span>
            <button class="status-toggle ${task.status.toLowerCase()}" onclick="toggleStatus('${task.id}', '${task.status}')">${task.status}</button>
            <i class="fa-solid fa-trash delete-btn" onclick="deleteTask('${task.id}')"></i>

        `;
        tasksContainer.appendChild(li);
      });
    });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = {
    title: titleInput.value,
    status: statusInput.value
  };

  fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  })
    .then(() => {
      form.reset();
      loadTasks();
    });
});

function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === "pending" ? "completed" : "pending";
  fetch(`/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  }).then(loadTasks);
}

function deleteTask(id) {
  fetch(`/tasks/${id}`, {
    method: "DELETE"
  }).then(loadTasks);
}

loadTasks();
