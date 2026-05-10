var input = document.querySelector("input");
var todolist = document.querySelector(".todolist");

var tasks = [];

function addTodo() {
  var todoText = input.value;
  if (todoText) {
    tasks.push({ text: todoText, completed: false });
    input.value = "";
  }
  renderTasks();
}

function renderTasks() {
  todolist.innerHTML = "";
  for (var elem of tasks) {
    var li = document.createElement("li");
    li.textContent = elem.text;
    todolist.appendChild(li);
  }
}
