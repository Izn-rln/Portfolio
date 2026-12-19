import { qs, safeUrl } from "../utils/dom.js";

const MAX_PARTICLES = 80;
const LINK_DISTANCE = 120;

export function applyBackdrop(data) {
  const layer = qs("#bgimg");
  const image = safeUrl(data.bg);

  if (!image) {
    layer.style.backgroundImage = "none";
    return;
  }

  const shade = `rgba(5,7,13,${data.dim})`;
  layer.style.backgroundImage = `linear-gradient(${shade},${shade}),url('${encodeURI(image)}')`;
}

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.4 + 0.4
  };
}

export function startConstellation(canvas) {
  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(MAX_PARTICLES, Math.floor((width * height) / 14000));
    particles = Array.from({ length: count }, () => createParticle(width, height));
  }

  function move(particle) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;
  }

  function drawDot(particle) {
    context.fillStyle = "#39ff88cc";
    context.beginPath();
    context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    context.fill();
  }

  function drawLinks() {
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance >= LINK_DISTANCE) continue;
        context.strokeStyle = `rgba(94,225,255,${0.18 * (1 - distance / LINK_DISTANCE)})`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }
  }

  function frame() {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      move(particle);
      drawDot(particle);
    });
    drawLinks();
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  frame();
}
