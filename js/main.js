const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
}
const form = document.getElementById("contactForm");
const ok = document.getElementById("formOk");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const text = encodeURIComponent(`Olá, Egon. Sou ${data.get("nome") || ""}. Contato: ${data.get("contato") || ""}. Projeto: ${data.get("mensagem") || ""}`);
    window.open(`https://wa.me/5521999990000?text=${text}`, "_blank");
    if (ok) ok.hidden = false;
    form.reset();
  });
}
