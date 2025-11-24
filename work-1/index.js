const timeTxtEl = document.getElementById("time");
const timeDisplay = document.getElementById("time-display");
const btnStart = document.getElementById("btn-start");
const message = document.getElementById("message");

let time = 60;
let isRunning = false;

timeDisplay.textContent = time;

function handleStartTimer() {
    const timerId = setInterval(() => {
        time--;
        console.log(time);
        timeDisplay.textContent = time;
        if (time === 30) {
            message.textContent = "Залишилось половина часу!";
        };
        if (time <= 0) {
            message.textContent = "Час вийшов";
            clearInterval(timerId)
        };
        }, 6000);         
};

btnStart.addEventListener("click", handleStartTimer);