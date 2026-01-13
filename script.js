let currentFilter = "all";

 let h1=document.getElementById("head")
 h1.addEventListener("mouseover",function(){
    h1.style.color="#1da1ff"
 })
 h1.addEventListener("mouseout",function(){
    h1.style.color="white"
 })


function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleTask(this)">${input.value}</span>
        <button class="delete" onclick="deleteTask(this)">🗑</button>
    `;
    document.getElementById("taskList").appendChild(li);
     input.value = "";
}

function deleteTask(btn) {
    btn.parentElement.remove();
}
function toggleTask(text) {
    text.parentElement.classList.toggle("completed");
    applyFilter();
}

function filterTasks(type) {
    currentFilter = type;
    document.querySelectorAll(".filters button").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");
    applyFilter();
}

function applyFilter() {
     let tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {
        if (currentFilter === "all") task.style.display = "flex";
        if (currentFilter === "active")
            task.style.display = task.classList.contains("completed") ? "none" : "flex";
        if (currentFilter === "completed")
            task.style.display = task.classList.contains("completed") ? "flex" : "none";
    });
}