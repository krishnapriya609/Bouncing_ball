const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

const countDisplay = document.getElementById("count");

let balls = [];
let paused = false;

function random(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function randomRGB() {
  return `rgb(${random(0,255)}, ${random(0,255)}, ${random(0,255)})`;
}

class Ball {
  constructor(x, y, velX, velY, color, size) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  update() {

    this.velY += 0.05;

    if ((this.x + this.size) >= width) {
      this.velX = -Math.abs(this.velX);
    }

    if ((this.x - this.size) <= 0) {
      this.velX = Math.abs(this.velX);
    }

    if ((this.y + this.size) >= height) {
      this.velY = -Math.abs(this.velY) * 0.95;
    }

    if ((this.y - this.size) <= 0) {
      this.velY = Math.abs(this.velY);
    }

    this.x += this.velX;
    this.y += this.velY;
  }

  collisionDetect() {
    for (const ball of balls) {
      if (this !== ball) {

        const dx = this.x - ball.x;
        const dy = this.y - ball.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.size + ball.size) {
          this.color = randomRGB();
          ball.color = randomRGB();
        }
      }
    }
  }
}

function createBall(x, y) {
  balls.push(
    new Ball(
      x,
      y,
      random(-7, 7),
      random(-7, 7),
      randomRGB(),
      random(10, 20)
    )
  );

  countDisplay.textContent = balls.length;
}

for (let i = 0; i < 25; i++) {
  createBall(
    random(20, width - 20),
    random(20, height - 20)
  );
}

canvas.addEventListener("click", (e) => {
  createBall(e.clientX, e.clientY);
});

window.addEventListener("keydown", (e) => {

  if (e.code === "Space") {
    paused = !paused;
  }

  if (e.key.toLowerCase() === "b") {
    document.body.style.backgroundColor = randomRGB();
  }

});

function loop() {

  if (!paused) {

    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(0, 0, width, height);

    for (const ball of balls) {
      ball.draw();
      ball.update();
      ball.collisionDetect();
    }
  }

  requestAnimationFrame(loop);
}

loop();

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});