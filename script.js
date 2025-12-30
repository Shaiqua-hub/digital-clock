// CLOCK
const clockTimeEl = document.getElementById("clock-time");

// ALARM
const alarmTimeInput = document.getElementById("alarm-time");
const alarmSetBtn = document.getElementById("set-alarm");
const alarmClearBtn = document.getElementById("clear-alarm");
const alarmStatusEl = document.getElementById("alarm-status");

// TIMER (not implemented yet, only variables)
const countdownMinutesInput = document.getElementById("countdown-minutes");
const countdownDisplay = document.getElementById("countdown-display");
const countdownStartBtn = document.getElementById("countdown-start");
const countdownPauseBtn = document.getElementById("countdown-pause");
const countdownResetBtn = document.getElementById("countdown-reset");
const countdownStatusEl = document.getElementById("countdown-status");

// Alarm state
let alarmTime = null;
let alarmRinging = false;

// UPDATE CLOCK
function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clockTimeEl.textContent = `${hours}:${minutes}:${seconds}`;

    checkAlarm(now);
}

setInterval(updateClock, 1000);
updateClock();

// CHECK ALARM
function checkAlarm(now) {
    if (!alarmTime || alarmRinging) return;

    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
    ).padStart(2, "0")}`;

    if (currentTime === alarmTime) {
        alarmRinging = true;
        alarmStatusEl.textContent = "Alarm Ringing!";
        alert("Alarm!");
    }
}

// SET ALARM
function setAlarm() {
    if (!alarmTimeInput.value) {
        alarmStatusEl.textContent = "Pick a time first";
        return;
    }

    alarmTime = alarmTimeInput.value;
    alarmRinging = false;
    alarmStatusEl.textContent = `Alarm set for ${alarmTime}`;
}

// CLEAR ALARM
function clearAlarm() {
    alarmTime = null;
    alarmRinging = false;
    alarmStatusEl.textContent = "No alarm set";
}

// BUTTON EVENTS
alarmSetBtn.addEventListener("click", setAlarm);
alarmClearBtn.addEventListener("click", clearAlarm);

// TIMER STATE
let countdownInterval = null;
let remainingSeconds = 0;

// FORMAT TIME MM:SS
function formatTime(seconds) {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

// START TIMER
function startTimer() {
    if (countdownInterval) return;

    if (remainingSeconds === 0) {
        const minutes = parseInt(countdownMinutesInput.value, 10);

        if (!minutes || minutes <= 0) {
            countdownStatusEl.textContent = "Enter valid minutes";
            return;
        }

        remainingSeconds = minutes * 60;
    }

    countdownStatusEl.textContent = "Timer running";

    countdownInterval = setInterval(() => {
        remainingSeconds--;
        countdownDisplay.textContent = formatTime(remainingSeconds);

        if (remainingSeconds <= 0) {
            clearInterval(countdownInterval);
            countdownInterval = null;
            countdownStatusEl.textContent = "Time up";
        }
    }, 1000);
}

// PAUSE TIMER
function pauseTimer() {
    clearInterval(countdownInterval);
    countdownInterval = null;
    countdownStatusEl.textContent = "Timer paused";
}

// RESET TIMER
function resetTimer() {
    clearInterval(countdownInterval);
    countdownInterval = null;
    remainingSeconds = 0;
    countdownDisplay.textContent = "00:00";
    countdownStatusEl.textContent = "Set mins and press start";
}

// TIMER BUTTON EVENTS
countdownStartBtn.addEventListener("click", startTimer);
countdownPauseBtn.addEventListener("click", pauseTimer);
countdownResetBtn.addEventListener("click", resetTimer);

