const timeDisplay = document.getElementById("time-display");
const btnStart = document.getElementById("btn-start");
const message = document.getElementById("message");

let seconds = 3000;
// seconds--;
let isRunning = false;


function handleStartTimer() {
    const timerId = setInterval(() => {
        seconds--;
        console.log(seconds);
        // timeTxtEl.textContent = seconds;
        if (seconds === 1000) {
            message.textContent = "пройшло 20 секунд, залишилось 10 секунд!";
            function myMove() {
            var elem = document.getElementById("boxAnimatiom");
            var pos = 0;
            // var id = setInterval(frame, 10);
            function frame() {
                if (pos === 350) {
                    clearInterval(id);
                } else {
                    pos++;
                    elem.style.top = pos + 'px';
                    elem.style.left = pos + 'px';
                };
            };
            var id = setInterval(frame, 10);
            };

            myMove()

        };
        if (seconds <= 0) {
            clearInterval(timerId)
        };
    }, 1);
};

btnStart.addEventListener("click", handleStartTimer);