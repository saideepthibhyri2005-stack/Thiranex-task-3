let taskList = document.getElementById("taskList");

window.onload = function () {
    loadTasks();
};

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(task, false);

    input.value = "";

    saveTasks();
}

function createTask(task, completed) {

    let li = document.createElement("li");

    if (completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <input type="checkbox" ${completed ? "checked" : ""} onchange="toggleComplete(this)">
        <span>${task}</span>

        <div>
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    taskList.appendChild(li);
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
    saveTasks();
}

function editTask(button) {

    let span = button.parentElement.previousElementSibling;

    let newTask = prompt("Edit Task", span.innerText);

    if (newTask !== null && newTask.trim() !== "") {
        span.innerText = newTask;
        saveTasks();
    }
}

function toggleComplete(checkbox) {
    checkbox.parentElement.classList.toggle("completed");
    saveTasks();
}

function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (item) {

        tasks.push({
            text: item.querySelector("span").innerText,
            completed: item.classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {
        createTask(task.text, task.completed);
    });

}