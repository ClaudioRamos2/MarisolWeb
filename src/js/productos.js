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

    const textoOriginal = boton.textContent;
    boton.textContent = "¡Agregado!";
    boton.classList.add("is-added");

    setTimeout(() => {
        boton.textContent = textoOriginal;
        boton.classList.remove("is-added");
    }, 1200);
});