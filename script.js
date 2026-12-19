// IMPORTANTE: substitua pelo WhatsApp do responsável, com código do país e DDD.
// Exemplo de formato: 5531999999999 (somente números).
const WHATSAPP_NUMBER = "SEU_NUMERO_AQUI";
const message = encodeURIComponent("Olá! Conheci o Espaço Gourmet pelo site e gostaria de consultar a disponibilidade para uma data.");

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.addEventListener("click", event => {
    if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
      event.preventDefault();
      alert("O WhatsApp ainda precisa ser configurado. Edite o número no arquivo script.js.");
      return;
    }
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
  });
});
function closeLightbox(){ lightbox.classList.remove("open"); lightboxImage.src = ""; }
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeLightbox(); });
document.getElementById("year").textContent = new Date().getFullYear();
