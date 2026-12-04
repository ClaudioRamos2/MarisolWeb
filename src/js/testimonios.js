import { guardarTestimonio, obtenerTestimonios } from "./firebase.js";

const lista = document.getElementById("testimonios-lista");
const estado = document.getElementById("testimonios-estado");
const form = document.getElementById("form-testimonio");
const btn = document.getElementById("t-enviar");
const msg = document.getElementById("t-mensaje-form");

const esc = (t) =>
    String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function estrellas(n) {
    const v = Math.max(0, Math.min(5, Number(n) || 0));
    return "★".repeat(v) + "☆".repeat(5 - v);
}

function mostrarMsg(texto, ok) {
    msg.textContent = texto;
    msg.hidden = !texto;
    msg.classList.toggle("feedback__msg--ok", !!ok);
    msg.classList.toggle("feedback__msg--error", !ok);
}

async function cargar() {
    try {
        const items = (await obtenerTestimonios()).sort(
            (a, b) => (b.creadoEn?.seconds || 0) - (a.creadoEn?.seconds || 0)
        );
        if (!items.length) {
            estado.textContent = "Aún no hay comentarios. ¡Sé la primera persona en escribir uno!";
            return;
        }
        estado.hidden = true;
        lista.innerHTML = items
            .map(
                (t) => `
            <article class="testimonio-card">
                <div class="testimonio-card__estrellas" aria-label="${esc(t.calificacion)} de 5">${estrellas(t.calificacion)}</div>
                <p class="testimonio-card__texto">“${esc(t.mensaje)}”</p>
                <p class="testimonio-card__autor">— ${esc(t.nombre)}</p>
            </article>`
            )
            .join("");
    } catch (e) {
        console.error(e);
        estado.textContent = "No pudimos cargar los comentarios. Intenta más tarde.";
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    mostrarMsg("");

    const nombre = document.getElementById("t-nombre").value.trim();
    const mensaje = document.getElementById("t-mensaje").value.trim();
    const sel = form.querySelector('input[name="calificacion"]:checked');

    if (!nombre || !mensaje) return mostrarMsg("Escribe tu nombre y tu comentario.", false);
    if (!sel) return mostrarMsg("Elige una calificación.", false);

    btn.disabled = true;
    try {
        await guardarTestimonio({ nombre, mensaje, calificacion: Number(sel.value) });
        form.reset();
        mostrarMsg("¡Gracias por tu comentario!", true);
        cargar();
    } catch (err) {
        console.error(err);
        mostrarMsg("No pudimos enviar tu comentario. Intenta de nuevo.", false);
    } finally {
        btn.disabled = false;
    }
});

cargar();