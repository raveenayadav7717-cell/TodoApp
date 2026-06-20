function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    // Input validation
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    // Task text
    let span = document.createElement("span");
    span.innerText = task;
    span.classList.add("task-text");

    // Mark task as completed
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    // Clear input field
    input.value = "";
}