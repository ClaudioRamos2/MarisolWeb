import { agregarAlCarrito } from "./carrito.js";

const crearId = (texto) =>
    texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const leerPrecio = (texto) => Number(texto.replace(/[^\d.]/g, ""));

document.addEventListener("click", (evento) => {
    const boton = evento.target.closest(".product-card__cta");
    if (!boton) return;

    evento.preventDefault();

    const tarjeta = boton.closest(".product-card");
    const nombre = tarjeta.dataset.nombre;

    agregarAlCarrito({
        id: crearId(nombre),
        nombre,
        precio: leerPrecio(tarjeta.dataset.precio),
    });

    if (!boton.classList.contains("is-added")) {
        boton.dataset.textoOriginal = boton.textContent;
    }

    boton.textContent = "¡Agregado!";
    boton.classList.add("is-added");

    clearTimeout(boton.temporizador);
    boton.temporizador = setTimeout(() => {
        boton.textContent = boton.dataset.textoOriginal;
        boton.classList.remove("is-added");
    }, 1200);
});