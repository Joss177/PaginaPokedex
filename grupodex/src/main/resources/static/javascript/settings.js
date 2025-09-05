document.addEventListener("DOMContentLoaded", () => {
  const formMessage = document.getElementById("formMessage");
  const profileImg = document.getElementById("profileImg");
  const clase3DInput = document.getElementById("clase3DInput");

  // Campos editables
  const campos = [
    "nombre", "contrasena", "altura", "peso", "categoria",
    "habilidad", "tipo", "debilidad", "frase_meme"
  ];

  // Mostrar mensaje temporal
  const showMessage = (msg, color = "lime") => {
    formMessage.textContent = msg;
    formMessage.style.color = color;
    setTimeout(() => formMessage.textContent = "", 2500);
  };

  // Cargar datos del usuario
  const cargarDatos = async () => {
    try {
      const res = await fetch("/api/usuario");
      if (!res.ok) throw new Error("Error cargando datos del usuario");
      const usuario = await res.json();

      profileImg.src = usuario.clase3D || "/images/fotoDesconocido.png";

      campos.forEach(campo => {
        const span = document.getElementById(`${campo}Span`);
        const input = document.querySelector(`.edit-input[name="${campo}"]`);
        if (span) span.textContent = usuario[campo] ?? "—";
        if (input) input.value = usuario[campo] ?? "";
      });
    } catch (err) {
      console.error(err);
      showMessage("❌ Error cargando datos del usuario", "red");
    }
  };

  cargarDatos();

  // Editar y guardar por campo
  campos.forEach(campo => {
    const editBtn = document.querySelector(`.edit-btn[data-field="${campo}"]`);
    const saveBtn = document.querySelector(`.save-btn[data-field="${campo}"]`);
    const input = document.querySelector(`.edit-input[name="${campo}"]`);
    const span = document.getElementById(`${campo}Span`);

    if (editBtn && saveBtn && input && span) {
      editBtn.addEventListener("click", () => {
        input.style.display = "inline-block";
        saveBtn.style.display = "inline-block";
        span.style.display = "none";
        editBtn.style.display = "none";
        input.focus();
      });

      saveBtn.addEventListener("click", async () => {
        try {
          const valor = input.value;
          const body = {};
          body[campo] = valor;

          const res = await fetch(`/api/usuario/${campo}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
          });
          if (!res.ok) throw new Error("No se pudo actualizar el campo");

          span.textContent = valor;
          input.style.display = "none";
          saveBtn.style.display = "none";
          span.style.display = "inline-block";
          editBtn.style.display = "inline-block";

          showMessage("✅ Actualizado correctamente");
        } catch (err) {
          console.error(err);
          showMessage("❌ Error al actualizar", "red");
        }
      });
    }
  });

  // Cambiar imagen al hacer clic en la foto
  if (profileImg && clase3DInput) {
    profileImg.addEventListener("click", () => clase3DInput.click());

    clase3DInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("clase3D", file);

      try {
        const res = await fetch("/api/usuario/clase3D", {
          method: "PUT",
          body: formData
        });
        if (!res.ok) throw new Error("No se pudo actualizar la imagen");

        const data = await res.json();
        profileImg.src = data.clase3D || "/images/fotoDesconocido.png";
        showMessage("✅ Imagen actualizada");
      } catch (err) {
        console.error(err);
        showMessage("❌ Error al actualizar imagen", "red");
      }
    });
  }
});
