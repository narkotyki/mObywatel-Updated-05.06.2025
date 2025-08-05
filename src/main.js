
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let targetX = 50;
let targetY = 150;
let targetDir = 2;

let ball = { x: 300, y: 390, radius: 5, dy: 0, active: false };

function drawTarget() {
  ctx.fillStyle = "red";
  ctx.fillRect(targetX, targetY, 50, 20);
}

function drawBall() {
  if (ball.active) {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();
  }
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Move target
  targetX += targetDir;
  if (targetX + 50 > canvas.width || targetX < 0) targetDir *= -1;

  // Move ball
  if (ball.active) {
    ball.y -= 5;
    if (ball.y < 0) ball.active = false;

    // Collision
    if (
      ball.x > targetX &&
      ball.x < targetX + 50 &&
      ball.y < targetY + 20 &&
      ball.y > targetY
    ) {
      alert("Hit!");
      ball.active = false;
      ball.y = 390;
    }
  }

  drawTarget();
  drawBall();

  requestAnimationFrame(update);
}

canvas.addEventListener("click", () => {
  if (!ball.active) {
    ball.active = true;
    ball.y = 390;
  }
});

update();
