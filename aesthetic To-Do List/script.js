
// 1. Select HTML Elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");


// 2. Get tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// 3. Save tasks in Local Storage

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 4. Display Tasks

function displayTasks() {

    pendingTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    tasks.forEach((task, index) => {

        const taskDiv = document.createElement("div");
        taskDiv.className = "task";

        // Task checkbox and text

        const taskContent = document.createElement("div");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        taskContent.appendChild(checkbox);
        taskContent.appendChild(taskText);

        // Delete button

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "×";

        // Checkbox functionality

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Delete functionality

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        // Add elements to task card

        taskDiv.appendChild(taskContent);
        taskDiv.appendChild(deleteBtn);

        // Show pending or completed tasks

        if (task.completed) {
            completedTasks.appendChild(taskDiv);
        } else {
            pendingTasks.appendChild(taskDiv);
        }

    });
}


// 5. Add New Task

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
}


// 6. Add Button Event

addTaskBtn.addEventListener("click", addTask);


// 7. Press Enter to Add Task

taskInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        addTask();
    }

});


// 8. Display Existing Tasks

displayTasks();
