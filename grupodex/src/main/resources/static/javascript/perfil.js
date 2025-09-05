document.addEventListener("DOMContentLoaded", () => {
    const profileImg = document.getElementById("profileImg");
    const clase3DInput = document.getElementById("clase3DInput");
    const formMessage = document.getElementById("formMessage");

    // Función para mostrar mensaje temporal
    function showMessage(msg, type = "success") {
        formMessage.textContent = msg;
        formMessage.className = `form-message ${type}`;
        setTimeout(() => formMessage.textContent = "", 3000);
    }

    // Cargar datos del usuario
    async function cargarUsuario() {
        try {
            const res = await fetch("/api/usuario");
            const data = await res.json();

            document.getElementById("nombreSpan").textContent = data.nombre || "—";
            document.getElementById("matriculaSpan").textContent = data.matricula || "—";
            document.getElementById("alturaSpan").textContent = data.altura || "—";
            document.getElementById("pesoSpan").textContent = data.peso || "—";
            document.getElementById("categoriaSpan").textContent = data.categoria || "—";
            document.getElementById("habilidadSpan").textContent = data.habilidad || "—";
            document.getElementById("tipoSpan").textContent = data.tipo || "—";
            document.getElementById("debilidadSpan").textContent = data.debilidad || "—";
            document.getElementById("frase_memeSpan").textContent = data.frase_meme || "—";
            profileImg.src = data.clase3D || "/images/fotoDesconocido.png";

            // Rellenar inputs
            document.querySelector('input[name="nombre"]').value = data.nombre || "";
            document.querySelector('input[name="altura"]').value = data.altura || "";
            document.querySelector('input[name="peso"]').value = data.peso || "";
            document.querySelector('input[name="categoria"]').value = data.categoria || "";
            document.querySelector('input[name="habilidad"]').value = data.habilidad || "";
            document.querySelector('select[name="tipo"]').value = data.tipo || "";
            document.querySelector('input[name="debilidad"]').value = data.debilidad || "";
            document.querySelector('input[name="frase_meme"]').value = data.frase_meme || "";

        } catch (err) {
            showMessage("Error al cargar los datos", "error");
            console.error(err);
        }
    }

    cargarUsuario();

    // Editar campos
    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const field = btn.dataset.field;
            const group = btn.closest(".info-group");
            group.querySelector(".info-value").style.display = "none";
            group.querySelector(".edit-input").style.display = "inline-block";
            group.querySelector(".save-btn").style.display = "inline-block";
            btn.style.display = "none";
        });
    });

    // Guardar campos
    document.querySelectorAll(".save-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
            const field = btn.dataset.field;
            const group = btn.closest(".info-group");
            const input = group.querySelector(".edit-input");
            let valor = input.value;

            try {
                const res = await fetch(`/api/usuario/${field}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ [field]: valor })
                });
                const data = await res.json();
                showMessage(data.msg);

                group.querySelector(".info-value").textContent = valor || "—";
                group.querySelector(".info-value").style.display = "inline-block";
                input.style.display = "none";
                btn.style.display = "none";
                group.querySelector(".edit-btn").style.display = "inline-block";
            } catch (err) {
                showMessage("Error al guardar el campo", "error");
                console.error(err);
            }
        });
    });

    // Cambiar foto
    profileImg.addEventListener("click", () => {
        clase3DInput.click();
    });

    clase3DInput.addEventListener("change", async () => {
        const file = clase3DInput.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("clase3D", file);

        try {
            const res = await fetch("/api/usuario/clase3D", {
                method: "PUT",
                body: formData
            });
            const data = await res.json();
            profileImg.src = data.clase3D + "?" + new Date().getTime(); // evitar cache
            showMessage("Imagen actualizada");
        } catch (err) {
            showMessage("Error al subir la imagen", "error");
            console.error(err);
        }
    });
});
