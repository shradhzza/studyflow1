document.addEventListener('DOMContentLoaded', () => {
    // 1. Fetch total accumulated minutes from storage
    const totalMinutes = parseInt(localStorage.getItem('studyflow_total_minutes')) || 0;
    
    // Set a baseline target weekly goal of 5 Hours (300 total cumulative focus minutes)
    const weeklyGoalMinutes = 300;

    // 2. Identify layout target string injectors
    const totalTimeText = document.getElementById('stats-total-time');
    const percentText = document.getElementById('stats-progress-percent');
    const visualBar = document.getElementById('visual-progress-bar');

    // 3. Render time layout string text nicely
    if (totalMinutes < 60) {
        totalTimeText.textContent = `${totalMinutes} mins`;
    } else {
        const hours = (totalMinutes / 60).toFixed(1);
        totalTimeText.textContent = `${hours} hrs`;
    }

    // 4. Calculate progress percentage up to a maximum cap threshold of 100%
    let completionPercentage = Math.round((totalMinutes / weeklyGoalMinutes) * 100);
    if (completionPercentage > 100) completionPercentage = 100;

    // Inject percentage label values
    percentText.textContent = `${completionPercentage}%`;

    // 5. Fire off animation transition rendering updates to CSS bar layout track widths
    setTimeout(() => {
        visualBar.style.width = `${completionPercentage}%`;
    }, 200);
});