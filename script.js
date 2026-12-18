let defaultTime = 180;
let timeLeft = defaultTime;
let timerId = null;
let round = 1;

const display = document.getElementById('display');
const statusText = document.getElementById('status');
const roundText = document.getElementById('round');

function updateScreen() {
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  display.textContent = `${mins}:${secs}`;
}

function playGong() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, ctx.currentTime);
  osc.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.6);
}

document.getElementById('start-btn').addEventListener('click', () => {
  if (timerId !== null) return;
  statusText.textContent = 'Идёт раунд!';
  display.style.color = '#10b981';

  timerId = setInterval(() => {
    timeLeft--;
    updateScreen();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      statusText.textContent = 'Время вышло!';
      display.style.color = '#ef4444';
      playGong();

      round++;
      roundText.textContent = round;
    }
  }, 1000);
});

document.getElementById('pause-btn').addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  statusText.textContent = 'Пауза';
  display.style.color = '#f59e0b';
});

document.getElementById('reset-btn').addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  timeLeft = defaultTime;
  round = 1;
  roundText.textContent = round;
  updateScreen();
  statusText.textContent = 'Готов к работе';
  display.style.color = '#38bdf8';
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    defaultTime = Number(btn.dataset.time);
    timeLeft = defaultTime;
    updateScreen();
    statusText.textContent = 'Готов к работе';
    display.style.color = '#38bdf8';
  });
});
