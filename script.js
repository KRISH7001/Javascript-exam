const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const dueDateInput = document.getElementById("dueDate");
const priorityInput = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterPriority = document.getElementById("filterPriority");
const submitBtn = document.getElementById("submitBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function clearForm() {
    taskForm.reset();
    priorityInput.value = "medium";
    editId = null;
    submitBtn.textContent = "Add Task";
}


function addTask(e) {

    e.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const dueDate = dueDateInput.value;
    const priority = priorityInput.value;

   
    if (title === "" || dueDate === "") {
        alert("Please enter task title and due date!");
        return;
    }

    const task = {
        id: editId || Date.now(),
        title: title,
        description: description,
        dueDate: dueDate,
        priority: priority
    };

    if (editId !== null) {

      
        tasks = tasks.map(item =>
            item.id === editId ? task : item
        );

        alert("Task updated successfully!");

    } else {

       
        tasks.push(task);

        alert("Task added successfully!");
    }

    saveTasks();
    displayTasks();
    clearForm();
}


function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    const selectedPriority = filterPriority.value;

    if (selectedPriority !== "all") {
        filteredTasks = filteredTasks.filter(task =>
            task.priority === selectedPriority
        );
    }

    const searchText = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchText) ||
        task.description.toLowerCase().includes(searchText)
    );

    if (filteredTasks.length === 0) {
        taskList.innerHTML =
            '<div class="no-task">No tasks found!</div>';
        return;
    }

    filteredTasks.forEach(task => {

        const taskDiv = document.createElement("div");

        taskDiv.className = "task";

        taskDiv.innerHTML = `
            <h3>${escapeHTML(task.title)}</h3>

            <p>${escapeHTML(task.description)}</p>

            <p><strong>Due Date:</strong> ${escapeHTML(task.dueDate)}</p>

            <span class="priority ${task.priority}">
                ${task.priority.toUpperCase()}
            </span>

            <br>

            <button class="edit"
                onclick="editTask(${task.id})">
                Edit
            </button>

            <button class="delete"
                onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(taskDiv);

    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


function editTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    titleInput.value = task.title;
    descriptionInput.value = task.description;
    dueDateInput.value = task.dueDate;
    priorityInput.value = task.priority;

    editId = id;

    submitBtn.textContent = "Update Task";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        displayTasks();

        alert("Task deleted successfully!");
    }
}

searchInput.addEventListener("input", displayTasks);

filterPriority.addEventListener("change", displayTasks);

taskForm.addEventListener("submit", addTask);

displayTasks();
