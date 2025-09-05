document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");
  const numParticulas = 60; // ajusta cantidad

  for (let i = 0; i < numParticulas; i++) {
    const circleContainer = document.createElement("div");
    circleContainer.classList.add("circle-container");

    // tamaño aleatorio
    const size = Math.random() * 6 + 3; // 3px - 9px
    circleContainer.style.width = `${size}px`;
    circleContainer.style.height = `${size}px`;

    // posición aleatoria horizontal
    const posX = Math.random() * 100;
    circleContainer.style.left = `${posX}vw`;

    // duración más corta para que aparezcan rápido
    const duration = Math.random() * 10 + 5; // 5s - 15s
    const delay = Math.random() * 5;         // 0s - 5s
    circleContainer.style.animation = `move ${duration}s linear ${delay}s infinite`;

    const circle = document.createElement("div");
    circle.classList.add("circle");

    circleContainer.appendChild(circle);
    container.appendChild(circleContainer);
  }
});

// animación de movimiento (más rápida y visible desde abajo)
const style = document.createElement("style");
style.textContent = `
@keyframes move {
  from { transform: translateY(100vh); }
  to   { transform: translateY(-20vh); }
}`;
document.head.appendChild(style);
