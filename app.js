const tbody = document.getElementById("taskTable");
const popup = document.getElementById("popup");
const input = document.getElementById("taskInput");
const status = document.getElementById("statusInput");
const search = document.getElementById("search");
const toggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let edit = -1;

// Save tasks to Local Storage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Tasks
function render(filter = "") {

    tbody.innerHTML = "";

    tasks
        .filter(task =>
            task.name.toLowerCase().includes(filter.toLowerCase()) ||
            task.status.toLowerCase().includes(filter.toLowerCase())
        )
        .forEach((task, index) => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${task.name}</td>
                <td>${task.status}</td>

                <td class="actions">

                    <i onclick="editTask(${index})">✏️</i>

                    <i onclick="deleteTask(${index})">➖</i>

                </td>
            `;

            tbody.appendChild(row);

        });

    save();
}

// Add Button
document.getElementById("addBtn").onclick = () => {

    edit = -1;

    input.value = "";

    status.value = "Not Done";

    popup.classList.remove("hidden");

};

// Cancel Button
document.getElementById("cancelTask").onclick = () => {

    popup.classList.add("hidden");

};

// Save Button
document.getElementById("saveTask").onclick = () => {

    if (input.value.trim() === "") {

        alert("Please enter a task.");

        return;

    }

    const task = {

        name: input.value,

        status: status.value

    };

    if (edit === -1) {

        tasks.push(task);

    } else {

        tasks[edit] = task;

    }

    popup.classList.add("hidden");

    render(search.value);

};

// Edit Task
function editTask(index) {

    edit = index;

    input.value = tasks[index].name;

    status.value = tasks[index].status;

    popup.classList.remove("hidden");

}

// Delete Task
function deleteTask(index) {

    if (confirm("Do you want to delete this task?")) {

        tasks.splice(index, 1);

        render(search.value);

    }

}

// Dark Mode
toggle.addEventListener("change", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

});

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

    render(search.value);

});
// Search Tasks
search.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        render(search.value);

    }

});


// Load Theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    toggle.checked = true;

}

// Initial Render
render();