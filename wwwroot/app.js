
const tasksContainer = document.getElementById("tasks");
const addTaskButton = document.getElementById("add-task");
const form = document.getElementById("tasks-form");

let taskCounter = 1;

// Add a new assignment form.
addTaskButton.addEventListener("click", () => {
    const firstTask = tasksContainer.querySelector(".task-item");
    const newTask = firstTask.cloneNode(true);

    taskCounter++;

    newTask.querySelector(".task-title").textContent =
        `Tarea ${taskCounter}`;

    // Reset cloned inputs.
    newTask.querySelectorAll("[data-field]").forEach(input => {
        if (input.dataset.field === "color") {
            input.value = "#0000";
        } else {
            input.value = "";
        }
    });

    tasksContainer.appendChild(newTask);
});

// Remove an assignment form.
tasksContainer.addEventListener("click", event => {
    if (!event.target.classList.contains("remove-task")) {
        return;
    }

    const taskItems = tasksContainer.querySelectorAll(".task-item");

    if (taskItems.length <= 1) {
        alert("Debe existir al menos una tarea.");
        return;
    }

    event.target.closest(".task-item").remove();

    // Update task numbering.
    tasksContainer.querySelectorAll(".task-item").forEach((task, index) => {
        task.querySelector(".task-title").textContent =
            `Tarea ${index + 1}`;
    });

    taskCounter = tasksContainer.querySelectorAll(".task-item").length;
});
