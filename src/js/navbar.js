const toggle = document.querySelector(".navbar-toggle");
const nav = document.getElementById("navbar-nav");

if (toggle && nav) {
    const abrir = (abierto) => {
        toggle.setAttribute("aria-expanded", String(abierto));
        toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
        nav.classList.toggle("is-open", abierto);
    };

    toggle.addEventListener("click", () => {
        abrir(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (e) => {
        if (e.target.closest("a")) abrir(false);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") abrir(false);
    });

    window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
        if (e.matches) abrir(false);
    });
}