if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => {
      console.log("Service Worker Registered");
    });
}


let time = 25 * 60;
let timer = null;
let isRunning = false;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stoBtn");

function formatTime(seconds){
  let minutes = Math.floor(seconds/60);
  let remainingSeconds = seconds % 60;

  return `${minutes} : ${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
}

function updateDisplay(){
  timerDisplay.textContent = formatTime(time);
}

updateDisplay();


function startTimer() {
  if (isRunning) return;

  isRunning = true;

  timer = setInterval(() => {
    time--;

    updateDisplay();

    if (time <= 0) {
      clearInterval(timer);
      isRunning = false;
      alert("Time is up!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  time = 25 * 60;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);