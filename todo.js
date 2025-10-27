// Select key elements to target
const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");

function addTodo() {
  const task = input.value.trim();
  if(task === '') {
    alert("Please enter a task to continue...");
    return;
  }

  // create a list item
  const li = document.createElement("li");
  li.className = "flex justify-between items-center bg-gray-100 rounded-lg px-3 py-2";

  const span = document.createElement("span");
  span.textContent = task;
  span.className = "text-gray-700";

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600";

  delBtn.addEventListener("click", function() {
    li.remove();
  })

  // add to the list of todos
  li.appendChild(span);
  li.appendChild(delBtn);
  todoList.appendChild(li);

  input.value = "";
}

input.addEventListener("keypress", (e) => {
  if(e.key === 'Enter') {
    addTodo();
  }
})

addBtn.addEventListener("click", addTodo);