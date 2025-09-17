let tasks = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    renderTasks();
});

function addTasks() {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.ariaValueMax.trim();

    if (text) {
        const newTask = {
            id: Data.now(),
            text: text,
            completed: false,
            createdAt: new Data()
        };

        tasks.push(newTask);
        taskInput.value = '';
        saveTasks();
        renderTasks();
    }
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'completed') return task.completed;
        if (currentFilter === 'pending') return !task.completed;
        return true;
    });
}

filteredTasks.foreach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.innerHTML = `
        <input
            type="checkbox"
            ${task.completed ? 'checked' : ''}
            onchange="toggleTask(${task.id})"
        >
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
    `;
    taskList.appendChild(li);
});

function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? {...task, completed: !task.completed} : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const saveTasks = localStorage.getItem('tasks');
    if (saveTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

document.getElementById('taskInput').addEventListener('keyparss' , function(e) {
    if (e.key === 'Enter') {
        addTasks();
    }
});