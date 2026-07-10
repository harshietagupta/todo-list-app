// =========================
// DOM ELEMENTS
// =========================

const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");

const emptyMessage = document.getElementById("empty-message");
const themeBtn = document.getElementById("theme-btn");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function updateCounter() {
    totalTasks.textContent = `Total: ${todos.length}`;
    const completed = todos.filter(todo => todo.completed).length;
    completedTasks.textContent = `Completed: ${completed}`;
}

function updateEmptyState() {
    if (todos.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

function createTodo(todo, index) {

    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    // Text

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    if (todo.completed) {
        text.classList.add("completed");
    }


    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑";


    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        saveTodos();
        render();
    });

    deleteBtn.addEventListener("click", () => {
        li.style.opacity = "0";
        li.style.transform = "translateX(50px)";
        setTimeout(() => {
            todos.splice(index, 1);
            saveTodos();
            render();
        }, 250);
    });

    text.addEventListener("dblclick", () => {
        const newText = prompt("Edit Task", todo.text);
        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim();
            saveTodos();
            render();
        }
    });

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);
    return li;

}

function render() {
    list.innerHTML = "";
    let filtered = todos;
    if (currentFilter === "active") {
        filtered = todos.filter(todo => !todo.completed);
    }

    if (currentFilter === "completed") {
        filtered = todos.filter(todo => todo.completed);
    }

    filtered.forEach((todo) => {
        const index = todos.indexOf(todo);
        list.appendChild(createTodo(todo, index));
    });

    updateCounter();
    updateEmptyState();
}

function addTodo() {
    const text = input.value.trim();
    if (text === "") return;
    todos.unshift({
        text,
        completed: false
    });

    input.value = "";
    saveTodos();
    render();
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        currentFilter = button.dataset.filter;
        render();

    });
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {

    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀";

    } else {

        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";
    }
});

render();



