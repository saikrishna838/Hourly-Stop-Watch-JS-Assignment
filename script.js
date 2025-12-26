let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");
let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");

let counter = 0;
let isRunning = false;
let intervalId = null;

function updateTimer() {
    let mins = Math.floor(counter/60);
    let secs = counter % 60;
    
    minutes.textContent = mins < 10 ? "0" + mins : mins;
    seconds.textContent = secs < 10 ? "0" + secs : secs;
}
    
let countTimer = function(){
    counter = counter + 1;
    updateTimer();
    if(counter >= 3600){
        counter = 0;
        updateTimer();
    }
};


startBtn.addEventListener("click", function(){
    if(!isRunning) {
        intervalId = setInterval(countTimer, 1000);
        isRunning = true;
    }
});

stopBtn.onclick = function() {
  clearInterval(intervalId);
  isRunning = false;
  startBtn.textContent = "Start";
}