
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Charger les tâches au démarrage
document.addEventListener("DOMContentLoaded", loadTasks);

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task.text, task.completed));
}

// Sauvegarder les tâches
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li"). forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Créer une tâche
function createTask(text, completed = false) {
    const li = document.createElement("li");
    li.textContent = text;

    if (completed) li.classList.add("completed");

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
    });

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "×";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
}

// Ajouter une tâche
addBtn.addEventListener("click", function () {
    if (input.value === "") return;

    createTask(input.value);
    input.value = "";
    saveTasks();

});