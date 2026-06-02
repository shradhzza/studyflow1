document.addEventListener('DOMContentLoaded', () => {
    const settingsForm = document.getElementById('settings-form');
    const workDurationInput = document.getElementById('work-duration');
    const statusMsg = document.getElementById('save-status-msg');
    const clearDataBtn = document.getElementById('clear-data-btn');

    // 1. Initial State Initialization: Pull configuration or default to standard 25 mins
    const savedDuration = localStorage.getItem('studyflow_work_duration') || 25;
    workDurationInput.value = savedDuration;

    // 2. Form submission handler to update system preferences
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const durationValue = parseInt(workDurationInput.value);

        // Simple validation rule checks
        if (durationValue > 0 && durationValue <= 180) {
            localStorage.setItem('studyflow_work_duration', durationValue);
            
            // Render confirmation feedback message to user interface
            statusMsg.textContent = 'Settings saved successfully! 👍';
            statusMsg.style.color = '#27ae60';

            // Wipe confirmation text after 3 seconds
            setTimeout(() => {
                statusMsg.textContent = '';
            }, 3000);
        }
    });

    // 3. Danger Zone Reset Handler
    clearDataBtn.addEventListener('click', () => {
        const userConfirmed = confirm('Are you absolutely sure you want to clear all data? This reset action wipes all tasks and logged focus hours.');
        
        if (userConfirmed) {
            // Wipes all data keys tied to StudyFlow app operations
            localStorage.removeItem('studyflow_tasks');
            localStorage.removeItem('studyflow_total_minutes');
            localStorage.removeItem('studyflow_work_duration');
            
            // Refresh to standard value inside the input view element block right away
            workDurationInput.value = 25;
            
            statusMsg.textContent = 'Application database wiped successfully.';
            statusMsg.style.color = '#e74c3c';

            setTimeout(() => {
                statusMsg.textContent = '';
            }, 3000);
        }
    });
});