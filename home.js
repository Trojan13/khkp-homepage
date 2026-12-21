'use strict';

const startButton = document.querySelector('#game-start');
const gameArea = document.querySelector('#game-area');
const gameMessage = document.querySelector('#game-message');
const scoreDisplay = document.querySelector('#game-score');
const timeDisplay = document.querySelector('#game-time');
let score = 0;
let endTime = 0;
let timer;

function showTarget() {
  const target = document.createElement('button');
  target.type = 'button';
  target.className = 'game-target';
  target.setAttribute('aria-label', 'Ziel treffen');
  target.style.left = `${Math.random() * Math.max(0, gameArea.clientWidth - 48)}px`;
  target.style.top = `${Math.random() * Math.max(0, gameArea.clientHeight - 48)}px`;
  target.addEventListener('click', () => {
    if (Date.now() >= endTime) {
      finishGame();
      return;
    }
    score += 1;
    scoreDisplay.textContent = `Punkte: ${score}`;
    const hadFocus = document.activeElement === target;
    target.remove();
    showTarget();
    if (hadFocus) gameArea.querySelector('.game-target').focus();
  });
  gameArea.appendChild(target);
}

function finishGame() {
  clearInterval(timer);
  const target = gameArea.querySelector('.game-target');
  const hadFocus = document.activeElement === target;
  target?.remove();
  gameMessage.hidden = false;
  gameMessage.textContent = `Runde beendet! Du hast ${score} Punkte erzielt.`;
  timeDisplay.textContent = 'Zeit: 0 s';
  startButton.disabled = false;
  startButton.textContent = 'Noch einmal spielen';
  if (hadFocus) startButton.focus();
}

startButton.addEventListener('click', () => {
  score = 0;
  endTime = Date.now() + 30000;
  scoreDisplay.textContent = 'Punkte: 0';
  timeDisplay.textContent = 'Zeit: 30 s';
  gameMessage.hidden = true;
  startButton.disabled = true;
  startButton.textContent = 'Spiel läuft …';
  showTarget();
  gameArea.querySelector('.game-target').focus();
  timer = setInterval(() => {
    const seconds = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    timeDisplay.textContent = `Zeit: ${seconds} s`;
    if (seconds === 0) finishGame();
  }, 250);
});
