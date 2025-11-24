const timeTxtEl = document.getElementById("time");
const timeDisplay = document.getElementById("time-display");
const btnStart = document.getElementById("btn-start");
const message = document.getElementById("message");

let seconds = 300;
let isRunning = false;

timeTxtEl.textContent = seconds;


function handleStartTimer() {
    const timerId = setInterval(() => {
        seconds--;
        console.log(seconds);
        timeTxtEl.textContent = seconds;
        if (seconds === 100) {
           timeTxtEl.style.animation = "";
        // це потрібно зробити анімацію з текстом, чи картинкою?
        };
        if (seconds <= 0) {
            clearInterval(timerId)
        };
    }, 10);
};

btnStart.addEventListener("click", handleStartTimer);