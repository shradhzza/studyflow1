document.addEventListener('DOMContentLoaded', () => {
    // Run the function to sync our dashboard data
    updateDashboardStats();
});

function updateDashboardStats() {
    // 1. Fetch tasks from localStorage (or default to empty array if none exist)
    const storedTasks = JSON.parse(localStorage.getItem('studyflow_tasks')) || [];
    
    // Filter out only the tasks that are NOT completed yet
    const pendingTasks = storedTasks.filter(task => !task.completed);
    
    // Update the task number on the dashboard screen
    const taskCountElement = document.getElementById('dash-task-count');
    if (taskCountElement) {
        taskCountElement.textContent = pendingTasks.length;
    }

    // 2. Fetch accumulated study time (default to 0 if they haven't used the timer)
    const totalMinutes = localStorage.getItem('studyflow_total_minutes') || 0;
    const studyTimeElement = document.getElementById('dash-study-time');
    
    if (studyTimeElement) {
        if (totalMinutes < 60) {
            // If less than an hour, show minutes (e.g., "45 mins")
            studyTimeElement.textContent = `${totalMinutes} mins`;
        } else {
            // If more than an hour, convert to decimals (e.g., "1.5 hrs")
            const hours = (totalMinutes / 60).toFixed(1);
            studyTimeElement.textContent = `${hours} hrs`;
        }
    }

    // 3. Fetch customized timer settings (default to 25 minutes if not customized)
    const savedTimerMinutes = localStorage.getItem('studyflow_work_duration') || 25;
    const timerStatusElement = document.getElementById('dash-timer-status');
    if (timerStatusElement) {
        timerStatusElement.textContent = `${savedTimerMinutes}:00`;
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const activeList = document.getElementById('active-tasks-list');
    const completedList = document.getElementById('completed-tasks-list');

    // 1. Initial State: Pull stored list from browser DB, or fallback to empty array
    let taskArray = JSON.parse(localStorage.getItem('studyflow_tasks')) || [];

    // Render items right away upon loading up the webpage interface
    renderTasks();

    // 2. Event Listener: Handle adding a new item
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop standard page refreshing behavior

        const text = taskInput.value.trim();
        if (text === '') return;

        const newTask = {
            id: Date.now().toString(), // Creates a unique tracking ID string using timestamp
            title: text,
            completed: false
        };

        taskArray.push(newTask);
        saveAndRefresh();
        taskInput.value = ''; // Clean input field box ready for next typing sequence
    });

    // 3. Render Engine function to print out arrays to HTML blocks
    function renderTasks() {
        // Clear old structural elements inside DOM blocks first
        activeList.innerHTML = '';
        completedList.innerHTML = '';

        if(taskArray.length === 0) {
            activeList.innerHTML = '<li class="task-text" style="color:#94a3b8; font-style:italic;">No tasks added yet. Add some study blocks above!</li>';
            return;
        }

        taskArray.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';

            li.innerHTML = `
                <div class="task-item-left" onclick="toggleTaskStatus('${task.id}')">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                    <span class="task-text">${task.title}</span>
                </div>
                <button class="delete-btn" onclick="deleteTaskItem('${task.id}')">×</button>
            `;

            if (task.completed) {
                completedList.appendChild(li);
            } else {
                activeList.appendChild(li);
            }
        });
    }

    // 4. Save to localStorage database container block 
    function saveAndRefresh() {
        localStorage.setItem('studyflow_tasks', JSON.stringify(taskArray));
        renderTasks();
    }

    // Expose control actions globally so onclick target attributes can easily target them 
    window.toggleTaskStatus = function(taskId) {
        taskArray = taskArray.map(task => {
            if (task.id === taskId) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        saveAndRefresh();
    };

    window.deleteTaskItem = function(taskId) {
        taskArray = taskArray.filter(task => task.id !== taskId);
        saveAndRefresh();
    };
});