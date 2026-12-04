import { guardarPregunta, obtenerPreguntas, guardarRespuesta, obtenerRespuestas } from "./firebase.js";

const lista = document.getElementById("preguntas-lista");
const estado = document.getElementById("preguntas-estado");
const form = document.getElementById("form-pregunta");
const btn = document.getElementById("p-enviar");
const msg = document.getElementById("p-mensaje-form");

const esc = (t) =>
    String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const segundos = (x) => x.creadoEn?.seconds || 0;

function fecha(x) {
    const s = segundos(x);
    return s ? new Date(s * 1000).toLocaleDateString("es-HN", { day: "numeric", month: "short", year: "numeric" }) : "";
}

function mostrarMsg(el, texto, ok) {
    el.textContent = texto;
    el.hidden = !texto;
    el.classList.toggle("feedback__msg--ok", !!ok);
    el.classList.toggle("feedback__msg--error", !ok);
}

function pintarRespuesta(r) {
    return `
        <div class="respuesta">
            <p class="respuesta__texto">${esc(r.texto)}</p>
            <p class="respuesta__autor">${esc(r.nombre)}${r.fecha ? " · " + esc(r.fecha) : ""}</p>
        </div>`;
}

function pintarPregunta(p, respuestas) {
    const lista = [...respuestas];
    if (p.respuesta && p.respuesta.trim()) {
        lista.unshift({ texto: p.respuesta, nombre: "Marisol", fecha: "" });
    }
    const n = lista.length;

    return `
    <article class="pregunta-card" data-id="${esc(p.id)}">
        <h4 class="pregunta-card__q">${esc(p.pregunta)}</h4>
        <p class="pregunta-card__meta">${esc(p.nombre)}${fecha(p) ? " · " + esc(fecha(p)) : ""}</p>

        <div class="pregunta-card__respuestas">
            ${n ? lista.map(pintarRespuesta).join("") : '<p class="pregunta-card__vacia">Aún no hay respuestas. ¡Sé la primera persona en responder!</p>'}
        </div>

        <button type="button" class="pregunta-card__btn" data-accion="responder">Responder${n ? ` (${n})` : ""}</button>

        <form class="respuesta-form" hidden novalidate>
            <label>Tu nombre
                <input type="text" name="nombre" maxlength="60" placeholder="Ej. Ana Gómez" required>
            </label>
            <label>Tu respuesta
                <textarea name="texto" rows="3" maxlength="300" placeholder="Escribe tu respuesta..." required></textarea>
            </label>
            <div class="respuesta-form__acciones">
                <button type="submit" class="btn">Enviar respuesta</button>
                <button type="button" class="respuesta-form__cancelar" data-accion="cancelar">Cancelar</button>
            </div>
            <p class="feedback__msg" hidden></p>
        </form>
    </article>`;
}

async function cargar() {
    try {
        const [preguntas, respuestas] = await Promise.all([obtenerPreguntas(), obtenerRespuestas()]);

        const porPregunta = {};
        respuestas
            .sort((a, b) => segundos(a) - segundos(b))
            .forEach((r) => {
                (porPregunta[r.preguntaId] ||= []).push({ ...r, fecha: fecha(r) });
            });

        const items = preguntas.sort((a, b) => segundos(b) - segundos(a));

        if (!items.length) {
            lista.innerHTML = "";
            estado.hidden = false;
            estado.textContent = "Todavía no hay preguntas. ¡Haz la primera!";
            return;
        }
        estado.hidden = true;
        lista.innerHTML = items.map((p) => pintarPregunta(p, porPregunta[p.id] || [])).join("");
    } catch (e) {
        console.error(e);
        estado.hidden = false;
        estado.textContent = "No pudimos cargar las preguntas. Intenta más tarde.";
    }
}

lista.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-accion]");
    if (!boton) return;
    const card = boton.closest(".pregunta-card");
    const f = card.querySelector(".respuesta-form");

    if (boton.dataset.accion === "responder") {
        f.hidden = !f.hidden;
        if (!f.hidden) f.querySelector("input").focus();
    }
    if (boton.dataset.accion === "cancelar") {
        f.hidden = true;
        f.reset();
    }
});

// Enviar una respuesta
lista.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target.closest(".respuesta-form");
    if (!f) return;

    const aviso = f.querySelector(".feedback__msg");
    const nombre = f.elements.nombre.value.trim();
    const texto = f.elements.texto.value.trim();
    const preguntaId = f.closest(".pregunta-card").dataset.id;

    if (!nombre || !texto) return mostrarMsg(aviso, "Escribe tu nombre y tu respuesta.", false);

    const enviar = f.querySelector('button[type="submit"]');
    enviar.disabled = true;
    try {
        await guardarRespuesta({ preguntaId, nombre, texto });
        await cargar();
    } catch (err) {
        console.error(err);
        mostrarMsg(aviso, "No pudimos enviar tu respuesta. Intenta de nuevo.", false);
        enviar.disabled = false;
    }
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    mostrarMsg(msg, "");

    const nombre = document.getElementById("p-nombre").value.trim();
    const pregunta = document.getElementById("p-texto").value.trim();
    if (!nombre || !pregunta) return mostrarMsg(msg, "Escribe tu nombre y tu pregunta.", false);

    btn.disabled = true;
    try {
        await guardarPregunta({ nombre, pregunta });
        form.reset();
        mostrarMsg(msg, "¡Pregunta publicada!", true);
        await cargar();
    } catch (err) {
        console.error(err);
        mostrarMsg(msg, "No pudimos enviar tu pregunta. Intenta de nuevo.", false);
    } finally {
        btn.disabled = false;
    }
});

cargar();