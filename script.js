let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");
let counter = document.getElementById("taskCount");

window.onload = function(){
loadTasks();
updateCount();
}

button.onclick = addTask;

input.addEventListener("keypress", function(e){
if(e.key === "Enter"){
addTask();
}
});

function addTask(){

let taskText = input.value;

if(taskText === ""){
alert("Enter a task");
return;
}

let li = document.createElement("li");

let checkbox = document.createElement("input");
checkbox.type = "checkbox";

checkbox.onclick = function(){
if(checkbox.checked){
li.style.textDecoration = "line-through";
}else{
li.style.textDecoration = "none";
}
}

let span = document.createElement("span");
span.textContent = taskText;

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.className = "deleteBtn";

deleteBtn.onclick = function(){
li.remove();
saveTasks();
updateCount();
}

li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(deleteBtn);

list.appendChild(li);

input.value="";

saveTasks();
updateCount();

}

function saveTasks(){
localStorage.setItem("tasks", list.innerHTML);
}

function loadTasks(){
list.innerHTML = localStorage.getItem("tasks") || "";
}

function updateCount(){
let total = list.children.length;
counter.textContent = "Total Tasks: " + total;
}