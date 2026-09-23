let timeLeft = 25 * 60;
let timerRunning = false;
let interval;

const timerDisplay = document.querySelector('.timer');
const startBtn = document.querySelector('.start-btn');

startBtn.addEventListener('click', function() {
  if (!timerRunning) {
    timerRunning = true;
    startBtn.textContent = 'Pause';
    interval = setInterval(function() {
      timeLeft--;
      let minutes = Math.floor(timeLeft / 60);
      let seconds = timeLeft % 60;
      timerDisplay.textContent = 
        String(minutes).padStart(2, '0') + ':' + 
        String(seconds).padStart(2, '0');
      if (timeLeft === 0) {
        clearInterval(interval);
        startBtn.textContent = 'Start Focus';
        timerRunning = false;
        timeLeft = 25 * 60;
      }
    }, 1000);
  } else {
    clearInterval(interval);
    timerRunning = false;
    startBtn.textContent = 'Start Focus';
  }
});