document.addEventListener("DOMContentLoaded", () => {
  /* ===========================
     VARIABLES Y PASOS DEL FORMULARIO
  ============================ */
  const steps = document.querySelectorAll(".form-step");
  let currentStep = 0;

  const showStep = (i) => {
    try {
      steps.forEach((s, idx) => s.classList.toggle("active", idx === i));
    } catch (err) {
      console.error("Error mostrando paso:", err);
    }
  };

  const validateStep = (stepIndex) => {
    try {
      const step = steps[stepIndex];
      const inputs = step.querySelectorAll("input, select");
      let missingFields = [];

      inputs.forEach(input => {
        if ((input.required || input.getAttribute("required") !== null) && !input.value) {
          missingFields.push(input.previousElementSibling?.textContent || input.name);
        }
      });

      if (missingFields.length > 0) {
        alert("❌ Completa los siguientes campos antes de continuar:\n- " + missingFields.join("\n- "));
        return false;
      }

      return true;
    } catch (err) {
      console.error("Error validando paso:", err);
      return false;
    }
  };

  /* ===========================
     BOTONES DE NAVEGACIÓN
  ============================ */
  try {
    document.querySelectorAll(".next-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        try {
          if (validateStep(currentStep) && currentStep < steps.length - 1) {
            currentStep++;
            showStep(currentStep);
          }
        } catch (err) {
          console.error("Error al ir al siguiente paso:", err);
        }
      });
    });

    document.querySelectorAll(".prev-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        try {
          if (currentStep > 0) {
            currentStep--;
            showStep(currentStep);
          }
        } catch (err) {
          console.error("Error al ir al paso anterior:", err);
        }
      });
    });

    const exitBtn = document.getElementById("exitBtn");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        try {
          window.location.href = "/login";
        } catch (err) {
          console.error("Error redirigiendo a login:", err);
        }
      });
    }
  } catch (err) {
    console.error("Error en la navegación de pasos:", err);
  }

  showStep(currentStep);

  /* ===========================
     STATS BALANCEADOS
  ============================ */
  try {
    const bars = {
      fuerza: document.querySelector('.fuerza'),
      inteligencia: document.querySelector('.inteligencia'),
      velocidad: document.querySelector('.velocidad'),
      ataque: document.querySelector('.ataque')
    };

    const values = {
      fuerza: bars.fuerza.nextElementSibling,
      inteligencia: bars.inteligencia.nextElementSibling,
      velocidad: bars.velocidad.nextElementSibling,
      ataque: bars.ataque.nextElementSibling
    };

    const MAX_TOTAL = 25;
    const MAX_STAT = 10;

    const updateDisplay = () => {
      try {
        for (let key in bars) {
          values[key].textContent = bars[key].value;
        }
      } catch (err) {
        console.error("Error actualizando valores:", err);
      }
    };

    const adjustBars = (changedKey) => {
      try {
        let total = 0;
        for (let key in bars) total += parseInt(bars[key].value);

        if (total <= MAX_TOTAL) return;

        let exceso = total - MAX_TOTAL;
        const others = Object.keys(bars).filter(k => k !== changedKey);
        let remainingSum = others.reduce((sum, k) => sum + parseInt(bars[k].value), 0);
        if (remainingSum === 0) return;

        others.forEach(k => {
          const val = parseInt(bars[k].value);
          let reduc = Math.round((val / remainingSum) * exceso);
          bars[k].value = Math.max(0, val - reduc);
        });
      } catch (err) {
        console.error("Error ajustando stats:", err);
      }
    };

    for (let key in bars) {
      try {
        bars[key].addEventListener('input', () => {
          try {
            if (parseInt(bars[key].value) > MAX_STAT) bars[key].value = MAX_STAT;
            adjustBars(key);
            updateDisplay();
          } catch (err) {
            console.error(`Error en la barra ${key}:`, err);
          }
        });
      } catch (err) {
        console.error(`Error asignando evento a la barra ${key}:`, err);
      }
    }

    updateDisplay();
  } catch (err) {
    console.error("Error inicializando stats:", err);
  }

/* ===========================
   ENVÍO DE FORMULARIO
=========================== */
try {
  const form = document.getElementById("registroForm");
  if (form) {
    const messageDiv = document.createElement("div");
    messageDiv.id = "formMessage";
    messageDiv.style.textAlign = "center";
    messageDiv.style.margin = "1rem 0";
    form.prepend(messageDiv);

    form.addEventListener("submit", async (e) => {
      try {
        e.preventDefault();
        if (!validateStep(currentStep)) return;

        // Usar FormData para enviar archivo
        const formData = new FormData(form);

        const response = await fetch("/api/register", {
          method: "POST",
          body: formData // multipart/form-data automáticamente
        });

        if (!response.ok) {
          const msg = await response.text();
          throw new Error(msg || "Error registrando usuario");
        }

        messageDiv.textContent = "✅ Registro exitoso ✨";
        messageDiv.style.color = "lime";
        form.reset();
        showStep(0);

        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);

      } catch (err) {
        console.error("Error procesando el formulario:", err);
        messageDiv.textContent = "❌ Error registrando usuario: " + err.message;
        messageDiv.style.color = "red";
      }
    });
  }
} catch (err) {
  console.error("Error agregando evento submit:", err);
}


  try {
    document.body.classList.add("loaded");
  } catch (err) {
    console.error("Error mostrando formulario:", err);
  }
});
