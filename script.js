let taskCount = 3; // we already have Task 1, 2, 3

function addTask() {
  taskCount++;
  const taskList = document.getElementById("task-list");

  const newTask = document.createElement("h2");
  newTask.textContent = `Task ${taskCount}`;

  taskList.appendChild(newTask);
}
