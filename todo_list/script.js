document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    addTaskBtn.addEventListener('click', addTask);
    taskList.addEventListener('click', handleTaskActions);

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${taskText}</span>
                <button>Delete</button>
            `;
            taskList.appendChild(listItem);
            taskInput.value = '';
        }
    }

    function handleTaskActions(event) {
        if (event.target.tagName === 'BUTTON') {
            // Delete task
            event.target.parentNode.remove();
        } else if (event.target.tagName === 'SPAN') {
            // Mark as completed
            event.target.parentNode.classList.toggle('completed');
        }
    }
});