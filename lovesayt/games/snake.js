// games/snake.js - логика игры Змейка

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreSpan = document.getElementById('score');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [{x: 10, y: 10}];
let direction = {x: 0, y: 0};
let food = {};
let score = 0;
let gameRunning = true;
let gamePaused = false;

function generateFood() {
  food = {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  };
  for (let segment of snake) {
    if (segment.x === food.x && segment.y === food.y) {
      generateFood();
      break;
    }
  }
}

generateFood();

function draw() {
  ctx.fillStyle = '#1a1f2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ff6b6b';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

  ctx.fillStyle = '#4ade80';
  for (let segment of snake) {
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
  }

  if (snake.length > 0) {
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(snake[0].x * gridSize, snake[0].y * gridSize, gridSize - 2, gridSize - 2);
  }
}

function update() {
  if (!gameRunning || gamePaused) return;

  // Не двигаться, если направление не задано
  if (direction.x === 0 && direction.y === 0) return;

  const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};

  // Телепорт через стены
  if (head.x < 0) head.x = tileCount - 1;
  if (head.x >= tileCount) head.x = 0;
  if (head.y < 0) head.y = tileCount - 1;
  if (head.y >= tileCount) head.y = 0;

  // Столкновение с собой
  for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      gameRunning = false;
      alert(`Игра окончена! Ваш счёт: ${score}`);
      return;
    }
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreSpan.textContent = score;
    generateFood();
  } else {
    snake.pop();
  }

  draw();
}

setInterval(update, 150);

// Управление с клавиатуры
document.addEventListener('keydown', (e) => {
  if (!gameRunning || gamePaused) return;
  switch(e.key) {
    case 'ArrowUp':
      if (direction.y === 0) direction = {x: 0, y: -1};
      break;
    case 'ArrowDown':
      if (direction.y === 0) direction = {x: 0, y: 1};
      break;
    case 'ArrowLeft':
      if (direction.x === 0) direction = {x: -1, y: 0};
      break;
    case 'ArrowRight':
      if (direction.x === 0) direction = {x: 1, y: 0};
      break;
  }
});

// Кнопки управления
document.getElementById('upBtn').addEventListener('click', () => {
  if (!gameRunning || gamePaused) return;
  if (direction.y === 0) direction = {x: 0, y: -1};
});
document.getElementById('downBtn').addEventListener('click', () => {
  if (!gameRunning || gamePaused) return;
  if (direction.y === 0) direction = {x: 0, y: 1};
});
document.getElementById('leftBtn').addEventListener('click', () => {
  if (!gameRunning || gamePaused) return;
  if (direction.x === 0) direction = {x: -1, y: 0};
});
document.getElementById('rightBtn').addEventListener('click', () => {
  if (!gameRunning || gamePaused) return;
  if (direction.x === 0) direction = {x: 1, y: 0};
});

document.getElementById('restartBtn').addEventListener('click', () => {
  snake = [{x: 10, y: 10}];
  direction = {x: 0, y: 0};
  score = 0;
  scoreSpan.textContent = score;
  gameRunning = true;
  gamePaused = false;
  generateFood();
  draw();
});

document.getElementById('pauseBtn').addEventListener('click', () => {
  gamePaused = !gamePaused;
  document.getElementById('pauseBtn').innerHTML = gamePaused ? '<i class="fas fa-play"></i> Продолжить' : '<i class="fas fa-pause"></i> Пауза';
});

draw();