/* Tonales Lab · datos de contacto
   Cambien SOLO estas dos líneas antes de publicar.
   WhatsApp: 52 + los 10 dígitos del número, sin espacios, sin "+". Ejemplo: "527471234567" */
const WHATSAPP = "527471656735";
const CORREO = "tonaleslab@gmail.com";

const MENSAJE = "Hola, me interesa un agente de IA para mi negocio. Quiero agendar un diagnóstico.";

if (WHATSAPP) {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const texto = a.dataset.waText || MENSAJE;
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

if (CORREO) {
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = "mailto:" + CORREO;
    a.textContent = CORREO;
  });
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
