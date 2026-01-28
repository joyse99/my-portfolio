const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const petals = [];
const colors = ["#ffd1dc", "#fff0f5", "#ffe4e1", "#e6e6fa"];
const maxPetals = 60;

class Petal {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.size = Math.random() * 6 + 3;
    this.speedY = Math.random() * 0.4 + 0.2;
    this.speedX = Math.random() * 0.3 - 0.15;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.opacity = Math.random() * 0.25 + 0.05;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = Math.random() * 0.01 - 0.005;
  }

  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(this.x, this.y, this.size * 0.6, this.size, this.angle, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.angle += this.spin;

    if (this.y > canvas.height) {
      this.reset();
      this.y = -this.size;
    }
  }
}

for (let i = 0; i < maxPetals; i++) {
  petals.push(new Petal());
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
