document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
    const modal = document.getElementById("modal");
    const modalContent = modal.querySelector(".modal-content");
    const closeModal = document.getElementById("closeModal");

    const modalNombre = document.getElementById("modalNombre");
    const modalFrase = document.getElementById("modalFrase");
    const modalCategoria = document.getElementById("modalCategoria");
    const modalTipo = document.getElementById("modalTipo");
    const modalAltura = document.getElementById("modalAltura");
    const modalPeso = document.getElementById("modalPeso");
    const modalHabilidad = document.getElementById("modalHabilidad");
    const modalDebilidad = document.getElementById("modalDebilidad");
    const modalImagen = document.getElementById("modalImagen");

    const modalFuerzaBar = document.getElementById("modalFuerza");
    const modalInteligenciaBar = document.getElementById("modalInteligencia");
    const modalVelocidadBar = document.getElementById("modalVelocidad");
    const modalAtaqueBar = document.getElementById("modalAtaque");

    // Colores por tipo
    const tipoColorMap = {
        "Normal": "#A8A77A",
        "Fuego": "#EE8130",
        "Agua": "#6390F0",
        "Eléctrico": "#FFA500",
        "Planta": "#7AC74C",
        "Hielo": "#96D9D6",
        "Lucha": "#C22E28",
        "Veneno": "#A33EA1",
        "Tierra": "#E2BF65",
        "Volador": "#A98FF3",
        "Psíquico": "#F95587",
        "Bicho": "#A6B91A",
        "Roca": "#B6A136",
        "Fantasma": "#735797",
        "Dragón": "#6F35FC",
        "Siniestro": "#705746",
        "Acero": "#B7B7CE",
        "Hada": "#D685AD"
    };

    // ✅ Setea variables CSS para dibujar las barras en la tarjeta (sin tocar HTML)
    cards.forEach(card => {
        const f = Math.min(10, Math.max(0, parseInt(card.dataset.fuerza || 0)));
        const i = Math.min(10, Math.max(0, parseInt(card.dataset.inteligencia || 0)));
        const v = Math.min(10, Math.max(0, parseInt(card.dataset.velocidad || 0)));
        const a = Math.min(10, Math.max(0, parseInt(card.dataset.ataque || 0)));

        card.style.setProperty('--fuerza', (f * 10) + '%');
        card.style.setProperty('--inteligencia', (i * 10) + '%');
        card.style.setProperty('--velocidad', (v * 10) + '%');
        card.style.setProperty('--ataque', (a * 10) + '%');
    });

    cards.forEach(card => {
        card.addEventListener("click", () => {
            // ---- Giro momentáneo ----
            card.classList.add("flipping");
            setTimeout(() => card.classList.remove("flipping"), 600);

            // Datos del usuario
            const tipo = card.dataset.tipo || "Normal";
            const color = tipoColorMap[tipo] || "#fff";

            modalNombre.textContent = card.dataset.nombre || "-";
            modalFrase.textContent = card.dataset.frase || "-";
            modalCategoria.textContent = card.dataset.categoria || "-";
            modalTipo.textContent = card.dataset.tipo || "-";
            modalAltura.textContent = card.dataset.altura || "-";
            modalPeso.textContent = card.dataset.peso || "-";
            modalHabilidad.textContent = card.dataset.habilidad || "-";
            modalDebilidad.textContent = card.dataset.debilidad || "-";

            // Stats (modal)
            modalFuerzaBar.style.width       = `${parseInt(card.dataset.fuerza || 0) * 10}%`;
            modalInteligenciaBar.style.width = `${parseInt(card.dataset.inteligencia || 0) * 10}%`;
            modalVelocidadBar.style.width    = `${parseInt(card.dataset.velocidad || 0) * 10}%`;
            modalAtaqueBar.style.width       = `${parseInt(card.dataset.ataque || 0) * 10}%`;

            // Imagen
            modalImagen.src = card.dataset.imagen || "/images/fotoDesconocido.png";

            // Fondo del modal según tipo (degradado)
            modalContent.style.background = `linear-gradient(135deg, ${color}, #ffffff)`;

            // Mostrar modal
            modal.classList.remove("hidden");
        });
    });

    // Cerrar modal
    closeModal.addEventListener("click", () => modal.classList.add("hidden"));
    window.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
});
