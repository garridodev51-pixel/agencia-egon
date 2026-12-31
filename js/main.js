const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const setMenu = (open) => {
  navLinks.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
burger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// O botão é um link: abre o WhatsApp com a mensagem já escrita.
const form = document.getElementById("contactForm");
const waSend = document.getElementById("waSend");
const prepare = () => {
  const d = new FormData(form);
  const text = `Olá, Egon! Sou ${d.get("nome")}. Preciso de: ${d.get("servico")}. ${d.get("mensagem")}`;
  waSend.href = `https://wa.me/5598970199401?text=${encodeURIComponent(text)}`;
};
form.addEventListener("input", prepare);
form.addEventListener("submit", (e) => { e.preventDefault(); waSend.click(); });
waSend.addEventListener("click", (e) => {
  if (!form.reportValidity()) return e.preventDefault();
  prepare();
});
