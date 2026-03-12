// BrickBreaker.js — логика игры Арканоид

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreSpan = document.getElementById('score');

// Размеры
const paddleWidth = 100;
const paddleHeight = 12;
const ballRadius = 8;
const brickRowCount = 5;
const brickColumnCount = 8;
const brickWidth = 60;
const brickHeight = 20;
const brickPadding = 10;
const brickOffsetTop = 50;
const brickOffsetLeft = 30;

// Переменные игры
let score = 0;
let lives = 3;
let gameRunning = true;
let gamePaused = false;
let animationId = null;

// Позиция платформы
let paddleX = (canvas.width - paddleWidth) / 2;

// Позиция и скорость мяча
let ballX = canvas.width / 2;
let ballY = canvas.height - 30;
let ballDX = 3;
let ballDY = -3;

// Кирпичи
let bricks = [];
for (let c = 0; c < brickColumnCount; c++) {
  bricks[c] = [];
  for (let r = 0; r < brickRowCount; r++) {
    bricks[c][r] = { x: 0, y: 0, status: 1 };
  }
}

// Управление мышью
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const relativeX = e.clientX - rect.left;
  const scaleX = canvas.width / rect.width;
  let newX = relativeX * scaleX - paddleWidth / 2;
  if (newX < 0) newX = 0;
  if (newX > canvas.width - paddleWidth) newX = canvas.width - paddleWidth;
  paddleX = newX;
});

// Кнопки
document.getElementById('restartBtn').addEventListener('click', resetGame);
document.getElementById('pauseBtn').addEventListener('click', togglePause);

function togglePause() {
  gamePaused = !gamePaused;
  document.getElementById('pauseBtn').innerHTML = gamePaused ? '<i class="fas fa-play"></i> Продолжить' : '<i class="fas fa-pause"></i> Пауза';
  if (!gamePaused && gameRunning) {
    gameLoop();
  }
}

function resetGame() {
  score = 0;
  lives = 3;
  ballX = canvas.width / 2;
  ballY = canvas.height - 30;
  ballDX = 3;
  ballDY = -3;
  paddleX = (canvas.width - paddleWidth) / 2;
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      bricks[c][r].status = 1;
    }
  }
  gameRunning = true;
  gamePaused = false;
  document.getElementById('pauseBtn').innerHTML = '<i class="fas fa-pause"></i> Пауза';
  scoreSpan.textContent = score;
  draw();
  if (!animationId) {
    gameLoop();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Рисуем кирпичи
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      if (bricks[c][r].status === 1) {
        const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
        const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
        bricks[c][r].x = brickX;
        bricks[c][r].y = brickY;
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(brickX, brickY, brickWidth, brickHeight);
        ctx.strokeStyle = '#fff';
        ctx.strokeRect(brickX, brickY, brickWidth, brickHeight);
      }
    }
  }

  // Рисуем платформу
  ctx.fillStyle = '#4ade80';
  ctx.fillRect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight);
  ctx.strokeStyle = '#fff';
  ctx.strokeRect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight);

  // Рисуем мяч
  ctx.beginPath();
  ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#fbbf24';
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.stroke();

  // Отображаем жизни
  ctx.fillStyle = '#fff';
  ctx.font = '16px Poppins';
  ctx.fillText('Жизни: ' + lives, 10, 30);
}

function collisionDetection() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      const b = bricks[c][r];
      if (b.status === 1) {
        if (
          ballX > b.x &&
          ballX < b.x + brickWidth &&
          ballY > b.y &&
          ballY < b.y + brickHeight
        ) {
          ballDY = -ballDY;
          b.status = 0;
          score += 10;
          scoreSpan.textContent = score;
        }
      }
    }
  }
}

function update() {
  if (!gameRunning || gamePaused) return;

  // Столкновение со стенами
  if (ballX + ballRadius > canvas.width || ballX - ballRadius < 0) {
    ballDX = -ballDX;
  }
  if (ballY - ballRadius < 0) {
    ballDY = -ballDY;
  }
  if (ballY + ballRadius > canvas.height) {
    // Потеря жизни
    lives--;
    if (lives === 0) {
      gameRunning = false;
      alert('Игра окончена! Ваш счёт: ' + score);
      return;
    } else {
      // Сброс мяча
      ballX = canvas.width / 2;
      ballY = canvas.height - 30;
      ballDX = 3;
      ballDY = -3;
    }
  }

  // Столкновение с платформой
  if (
    ballY + ballRadius > canvas.height - paddleHeight &&
    ballY - ballRadius < canvas.height &&
    ballX > paddleX &&
    ballX < paddleX + paddleWidth
  ) {
    ballDY = -ballDY;
  }

  ballX += ballDX;
  ballY += ballDY;

  collisionDetection();

  // Проверка победы
  let bricksLeft = 0;
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      if (bricks[c][r].status === 1) bricksLeft++;
    }
  }
  if (bricksLeft === 0) {
    gameRunning = false;
    alert('Поздравляем! Вы выиграли! Счёт: ' + score);
  }

  draw();
}

function gameLoop() {
  update();
  if (gameRunning && !gamePaused) {
    animationId = requestAnimationFrame(gameLoop);
  }
}

resetGame(); // инициализация