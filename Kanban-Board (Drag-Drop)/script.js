let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentStatus = "";
let editId = null;

function saveStorage(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(){

document.querySelectorAll(".task-list").forEach(list=>list.innerHTML="");

tasks.forEach(task=>{

const div=document.createElement("div");

div.className="task";
div.draggable=true;
div.dataset.id=task.id;

div.innerHTML=`
<strong>${task.title}</strong>
<small>Due: ${task.date || "No date"}</small>
<span class="priority ${task.priority}">${task.priority}</span>

<div class="task-actions">
<button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
<button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
</div>
`;

div.addEventListener("dragstart",e=>{
e.dataTransfer.setData("text",task.id);
});

document
.querySelector(`[data-status="${task.status}"] .task-list`)
.appendChild(div);

});

saveStorage();

}

function openModal(status){

currentStatus=status;
document.getElementById("modal").style.display="flex";

}

function closeModal(){

document.getElementById("modal").style.display="none";

document.getElementById("taskTitle").value="";
document.getElementById("taskDate").value="";

editId=null;

}

function saveTask(){

const title=document.getElementById("taskTitle").value;
const date=document.getElementById("taskDate").value;
const priority=document.getElementById("taskPriority").value;

if(!title){
alert("Enter task title");
return;
}

if(editId){

const t=tasks.find(t=>t.id===editId);

t.title=title;
t.date=date;
t.priority=priority;

}else{

tasks.push({
id:Date.now(),
title,
date,
priority,
status:currentStatus
});

}

closeModal();
renderTasks();

}

function editTask(id){

const task=tasks.find(t=>t.id===id);

editId=id;

document.getElementById("taskTitle").value=task.title;
document.getElementById("taskDate").value=task.date;
document.getElementById("taskPriority").value=task.priority;

document.getElementById("modal").style.display="flex";

}

function deleteTask(id){

tasks=tasks.filter(t=>t.id!==id);

renderTasks();

}

document.querySelectorAll(".task-list").forEach(list=>{

list.addEventListener("dragover",e=>e.preventDefault());

list.addEventListener("drop",e=>{

e.preventDefault();

const id=e.dataTransfer.getData("text");

const task=tasks.find(t=>t.id==id);

task.status=list.closest(".column").dataset.status;

renderTasks();

});

});

document.getElementById("themeToggle").addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

renderTasks();