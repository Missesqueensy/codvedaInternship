
// Sélecteurs
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasksContainer = document.getElementById("tasksContainer");

// Charger les tâches sauvegardées depuis localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Fonction d'affichage des tâches
function renderTasks() {
  tasksContainer.innerHTML = ""; // reset du container

  if (tasks.length === 0) {
    // ✅ état vide quand aucune tâche
    tasksContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">No tasks yet</div>
        <div class="empty-state-subtext">Add a task above to get started!</div>
      </div>
    `;
    return;
  }

  // Génération des tâches
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-buttons">
        <button class="complete-btn" onclick="toggleTask(${index})">✔</button>
        <button class="delete-btn" onclick="deleteTask(${index})">✖</button>
      </div>
    `;
    tasksContainer.appendChild(li);
  });

  // Sauvegarder dans localStorage
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Ajouter une tâche
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text, completed: false });
    taskInput.value = "";
    renderTasks();
  }
});

// Ajouter avec "Enter"
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

// Marquer une tâche comme complétée
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Supprimer une tâche
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// ✅ Charger les tâches au démarrage
renderTasks();

// Charger au démarrage
function renderTasks() {
  const tasksContainer = document.getElementById("tasksContainer");
  tasksContainer.innerHTML = "";

  if (tasks.length === 0) {
    tasksContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">No tasks yet</div>
        <div class="empty-state-subtext">Add a task above to get started!</div>
      </div>
    `;
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-buttons">
        <button class="complete-btn" onclick="toggleTask(${index})">
          ✔
        </button>
        <button class="delete-btn" onclick="deleteTask(${index})">
          ✖
        </button>
      </div>
    `;
    tasksContainer.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}
