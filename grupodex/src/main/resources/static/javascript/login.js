document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const loginError = document.getElementById("login-error");
  const showRegister = document.getElementById("show-register");

  // Redirigir al registro
  showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "/register";
  });

  // Validación login
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.style.display = "none";

    const matricula = document.getElementById("matricula").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matricula, password })
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Usuario no registrado o contraseña incorrecta");
      }

      // Login correcto
      window.location.href = "/home";

    } catch (err) {
      loginError.textContent = err.message;
      loginError.style.display = "block";
    }
  });
});
