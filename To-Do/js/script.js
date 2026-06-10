// Select Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Add Task Event
addTaskBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    // Create li
    const li = document.createElement("li");
    li.className =
        "list-group-item d-flex justify-content-between align-items-center";

    // Task Text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Toggle Button
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Done";
    toggleBtn.className = "btn btn-success btn-sm me-2";

    toggleBtn.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn btn-danger btn-sm";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Button Group
    const div = document.createElement("div");
    div.appendChild(toggleBtn);
    div.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(div);

    taskList.appendChild(li);


    taskInput.value = "";
});