        // Get DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

//new task
function createTask(taskContent) {
    const li = document.createElement('li');
    
    // task completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            li.classList.add('task-completed');
        } else {
            li.classList.remove('task-completed');
        }
    });
    li.appendChild(checkbox);
    
    //task content
    const taskText = document.createElement('span');
    taskText.textContent = taskContent;
    li.appendChild(taskText);

    // Add 'delete' button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Event listener for adding a new task
addTaskBtn.addEventListener('click', () => {
    const taskContent = taskInput.value.trim();
    if (taskContent) {
        createTask(taskContent);
        taskInput.value = '';
    }
});

