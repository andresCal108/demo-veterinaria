// Cambia este número por el WhatsApp real de la veterinaria (57 + celular sin espacios)
const VET_WHATSAPP_NUMBER = "573009876543";

function openWhatsApp(text) {
  const url = `https://wa.me/${VET_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

function formatCOP(value) {
  return `$${value.toLocaleString("es-CO")} COP`;
}

// Menú móvil
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Enlaces directos a WhatsApp
document.querySelectorAll(".js-wa-link").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.preventDefault();
    const msg = el.dataset.message || "Hola, quiero información sobre Nube Veterinaria.";
    openWhatsApp(msg);
  });
});

// Filtro de servicios (Todos / Clínica / Baño y cuidado)
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter;

    filterButtons.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });

    serviceCards.forEach((card) => {
      const matches = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Cotizador interactivo de baño y peluquería
const quoteState = {
  species: "Perro",
  sizeLabel: "Pequeño (hasta 10 kg)",
  basePrice: 35000,
  serviceLabel: "Solo baño completo",
  serviceAdd: 0
};

const estimatedPriceEl = document.getElementById("estimatedPrice");
const extraNails = document.getElementById("extraNails");
const extraTeeth = document.getElementById("extraTeeth");

function calculateTotal() {
  let total = quoteState.basePrice + quoteState.serviceAdd;
  if (extraNails && extraNails.checked) total += Number(extraNails.dataset.add);
  if (extraTeeth && extraTeeth.checked) total += Number(extraTeeth.dataset.add);
  if (estimatedPriceEl) {
    estimatedPriceEl.textContent = formatCOP(total);
  }
  return total;
}

document.querySelectorAll(".choice-row").forEach((groupEl) => {
  const groupName = groupEl.dataset.group;
  const buttons = groupEl.querySelectorAll(".choice-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (groupName === "species") {
        quoteState.species = btn.dataset.value;
      } else if (groupName === "size") {
        quoteState.sizeLabel = btn.dataset.value;
        quoteState.basePrice = Number(btn.dataset.price);
      } else if (groupName === "serviceType") {
        quoteState.serviceLabel = btn.dataset.value;
        quoteState.serviceAdd = Number(btn.dataset.add);
      }

      calculateTotal();
    });
  });
});

[extraNails, extraTeeth].forEach((checkbox) => {
  if (checkbox) {
    checkbox.addEventListener("change", calculateTotal);
  }
});

const sendQuoteBtn = document.getElementById("sendQuoteBtn");
if (sendQuoteBtn) {
  sendQuoteBtn.addEventListener("click", () => {
    const total = calculateTotal();
    const extras = [];
    if (extraNails && extraNails.checked) extras.push(extraNails.dataset.label);
    if (extraTeeth && extraTeeth.checked) extras.push(extraTeeth.dataset.label);

    let msg = `Hola, usé el cotizador de la web para un *${quoteState.species}* (${quoteState.sizeLabel}). Servicio: *${quoteState.serviceLabel}*.`;
    if (extras.length > 0) {
      msg += ` Adicionales: ${extras.join(" y ")}.`;
    }
    msg += ` Estimado mostrado: ${formatCOP(total)}. ¿Qué disponibilidad tienen?`;

    openWhatsApp(msg);
  });
}

// Acordeón de preguntas frecuentes
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Formulario de cita veterinaria
const visitForm = document.getElementById("visitForm");
if (visitForm) {
  visitForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const owner = document.getElementById("ownerName").value.trim();
    const pet = document.getElementById("petName").value.trim();
    const type = document.getElementById("petType").value;
    const reason = document.getElementById("visitReason").value;
    const notes = document.getElementById("petNotes").value.trim();

    let msg = `Hola, soy ${owner}. Quiero agendar una cita para mi ${type.toLowerCase()} *${pet}*. Motivo: *${reason}*.`;
    if (notes) {
      msg += ` Detalle: ${notes}`;
    }

    openWhatsApp(msg);
  });
}
