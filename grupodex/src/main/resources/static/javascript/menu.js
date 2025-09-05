// Menú desplegable
const menuBtn = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Switch de tema con emoji ☀️ / 🌙
const modeSwitch = document.getElementById("modeSwitch");
const themeEmoji = document.getElementById("theme-emoji");

// Actualiza el emoji con animación
function updateThemeEmoji() {
  themeEmoji.classList.add("rotate");
  themeEmoji.textContent = document.body.classList.contains("dark") ? "🌙" : "☀️";
  setTimeout(() => themeEmoji.classList.remove("rotate"), 400);
}

// Cargar preferencia guardada
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  modeSwitch.checked = true;
} else {
  document.body.classList.remove("dark");
  modeSwitch.checked = false;
}
updateThemeEmoji();

// Cambiar modo con switch
modeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "day");
  updateThemeEmoji();
});

// **Renderiza los iconos de Lucide**
lucide.createIcons();