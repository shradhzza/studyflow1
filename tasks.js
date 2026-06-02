document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const activeList = document.getElementById('active-tasks-list');
    const completedList = document.getElementById('completed-tasks-list');

    let taskArray = JSON.parse(localStorage.getItem('studyflow_tasks')) || [];

    function renderTasks() {
        if (!activeList || !completedList) return;

        activeList.innerHTML = '';
        completedList.innerHTML = '';

        if (taskArray.length === 0) {
            activeList.innerHTML = '<li style="color:#94a3b8; font-style:italic; list-style:none;">No tasks added yet.</li>';
            return;
        }

        taskArray.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';

            // Create text container
            const leftDiv = document.createElement('div');
            leftDiv.className = 'task-item-left';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';
            checkbox.checked = task.completed;
            
            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = task.title;

            leftDiv.appendChild(checkbox);
            leftDiv.appendChild(span);

            // Create delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '×';

            li.appendChild(leftDiv);
            li.appendChild(deleteBtn);

            // Attach event listeners directly to elements (avoids global window bugs)
            leftDiv.addEventListener('click', () => {
                task.completed = !task.completed;
                saveAndRefresh();
            });

            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevents triggering the complete toggle
                taskArray = taskArray.filter(t => t.id !== task.id);
                saveAndRefresh();
            });

            if (task.completed) {
                completedList.appendChild(li);
            } else {
                activeList.appendChild(li);
            }
        });
    }

    function saveAndRefresh() {
        localStorage.setItem('studyflow_tasks', JSON.stringify(taskArray));
        renderTasks();
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (text === '') return;

        const newTask = {
            id: Date.now().toString(),
            title: text,
            completed: false
        };

        taskArray.push(newTask);
        saveAndRefresh();
        taskInput.value = '';
    });

    // Run on page load
    renderTasks();
});