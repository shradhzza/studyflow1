document.addEventListener('DOMContentLoaded', () => {
    // DOM Element selections
    const timeDisplay = document.getElementById('time-strings');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const alarmSound = document.getElementById('alarm-sound');

    // State Variables
    let countdownInterval = null;
    let isRunning = false;
    
    // Fallback to custom settings if they exist, otherwise use 25 minutes
    const sessionLengthMinutes = parseInt(localStorage.getItem('studyflow_work_duration')) || 25;
    let totalSecondsLeft = sessionLengthMinutes * 60;

    // Refresh layout view right away upon start
    updateDisplayStrings();

    // Event Listeners
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    function startTimer() {
        if (isRunning) return;

        isRunning = true;
        startBtn.disabled = true;
        pauseBtn.disabled = false;

        countdownInterval = setInterval(() => {
            totalSecondsLeft--;
            updateDisplayStrings();

            // Track study metrics globally to update dashboard every full minute completed
            if (totalSecondsLeft % 60 === 0) {
                logStudyProgressMinute();
            }

            if (totalSecondsLeft <= 0) {
                clearInterval(countdownInterval);
                alarmSound.play();
                alert('Session complete! Time to take a well-deserved short break.');
                resetTimer();
            }
        }, 1000);
    }

    function pauseTimer() {
        if (!isRunning) return;
        
        isRunning = false;
        clearInterval(countdownInterval);
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }

    function resetTimer() {
        isRunning = false;
        clearInterval(countdownInterval);
        
        const freshMinutes = parseInt(localStorage.getItem('studyflow_work_duration')) || 25;
        totalSecondsLeft = freshMinutes * 60;
        
        updateDisplayStrings();
        
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }

    function updateDisplayStrings() {
        const minutes = Math.floor(totalSecondsLeft / 60);
        const seconds = totalSecondsLeft % 60;
        
        // Pad numbers so they look correct (e.g. "05:09" instead of "5:9")
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');
        
        timeDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
    }

    function logStudyProgressMinute() {
        // Increment stored minutes inside localStorage database container
        let totalLoggedMinutes = parseInt(localStorage.getItem('studyflow_total_minutes')) || 0;
        totalLoggedMinutes += 1;
        localStorage.setItem('studyflow_total_minutes', totalLoggedMinutes);
    }
});