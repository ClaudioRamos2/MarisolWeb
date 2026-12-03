import pedidosPageData from "../data/pages/pedidosPage.js";
import { guardarPedido } from "./firebase.js";
import {
    obtenerCarrito,
    cambiarCantidad,
    quitarDelCarrito,
    vaciarCarrito,
    totalCarrito,
    formatoPrecio,
} from "./carrito.js";

const form = document.getElementById("form-pedido");
const carritoItems = document.getElementById("carrito-items");
const carritoVacio = document.getElementById("carrito-vacio");
const resumenItems = document.getElementById("resumen-items");
const resumenTotal = document.getElementById("resumen-total");
const campoDireccion = document.getElementById("campo-direccion");
const errorBox = document.getElementById("form-error");
const btnEnviar = document.getElementById("btn-enviar");
const confirmacion = document.getElementById("confirmacion");
const numeroPedido = document.getElementById("numero-pedido");
const btnWhatsapp = document.getElementById("btn-whatsapp");

const servicioTipo = document.getElementById("servicio-tipo");
const servicioCantidad = document.getElementById("servicio-cantidad");
const servicioArchivo = document.getElementById("servicio-archivo");
const servicioCampos = document.getElementById("servicio-campos");

function pintarCamposServicio() {
    const servicio = pedidosPageData.servicio_tipos.find((s) => s.valor === servicioTipo.value);
    const campos = servicio ? servicio.campos : [];

    servicioCampos.innerHTML = campos
        .map((c) => {
            if (c.tipo === "select") {
                const opciones = c.opciones
                    .map((o) => `<option value="${o.valor}">${o.texto}</option>`)
                    .join("");
                return `<label>${c.label}<select data-campo="${c.id}" data-label="${c.label}">${opciones}</select></label>`;
            }
            return `<label>${c.label}<input type="${c.tipo}" data-campo="${c.id}" data-label="${c.label}" placeholder="${c.placeholder || ""}"></label>`;
        })
        .join("");
}

function leerDetalles() {
    return [...servicioCampos.querySelectorAll("[data-campo]")]
        .map((el) => ({
            campo: el.dataset.campo,
            label: el.dataset.label,
            valor: el.tagName === "SELECT" ? el.options[el.selectedIndex].text : el.value.trim(),
        }))
        .filter((d) => d.valor);
}

servicioTipo.addEventListener("change", pintarCamposServicio);

function textoSeleccionado(select) {
    return select.options[select.selectedIndex].text;
}

function mostrarError(mensaje) {
    errorBox.textContent = mensaje;
    errorBox.hidden = !mensaje;
}

function pintarResumen(items) {
    const filas = items.map(
        (i) => `
        <div class="resumen__fila">
            <span>${i.cantidad} x ${i.nombre}</span>
            <span>${formatoPrecio(i.precio * i.cantidad)}</span>
        </div>`
    );

    if (servicioTipo.value) {
        const cantidad = servicioCantidad.value ? ` (${servicioCantidad.value})` : "";
        filas.push(`
        <div class="resumen__fila">
            <span>${textoSeleccionado(servicioTipo)}${cantidad}</span>
            <span>Por cotizar</span>
        </div>`);
    }

    resumenItems.innerHTML = filas.join("");
    resumenTotal.textContent = formatoPrecio(totalCarrito());
}

function pintarCarrito() {
    const items = obtenerCarrito();

    carritoItems.innerHTML = items
        .map(
            (i) => `
        <div class="carrito-item" data-id="${i.id}">
            <div class="carrito-item__info">
                <p class="carrito-item__nombre">${i.nombre}</p>
                <p class="carrito-item__precio">${formatoPrecio(i.precio)}</p>
            </div>
            <div class="carrito-item__cantidad">
                <button type="button" data-accion="menos" aria-label="Quitar uno">-</button>
                <span>${i.cantidad}</span>
                <button type="button" data-accion="mas" aria-label="Agregar uno">+</button>
            </div>
            <button type="button" class="carrito-item__quitar" data-accion="quitar">Quitar</button>
        </div>`
        )
        .join("");

    carritoVacio.hidden = items.length > 0;
    pintarResumen(items);
}

carritoItems.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-accion]");
    if (!boton) return;

    const id = boton.closest(".carrito-item").dataset.id;
    const accion = boton.dataset.accion;

    if (accion === "mas") cambiarCantidad(id, 1);
    if (accion === "menos") cambiarCantidad(id, -1);
    if (accion === "quitar") quitarDelCarrito(id);

    pintarCarrito();
});

form.addEventListener("input", (e) => {
    if (e.target.name === "entrega") {
        campoDireccion.hidden = e.target.value !== "domicilio";
    }
    pintarResumen(obtenerCarrito());
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    mostrarError("");

    const items = obtenerCarrito();
    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const entrega = form.querySelector('input[name="entrega"]:checked').value;
    const direccion = document.getElementById("direccion").value.trim();
    const notas = document.getElementById("notas").value.trim();
    const cantidadServicio = Number(servicioCantidad.value);

    if (items.length === 0 && !servicioTipo.value) {
        return mostrarError("Agrega al menos un producto o un servicio.");
    }
    if (servicioTipo.value && cantidadServicio < 1) {
        return mostrarError("Indica la cantidad del servicio.");
    }
    if (!nombre || !telefono) {
        return mostrarError("Escribe tu nombre y tu teléfono.");
    }
    if (entrega === "domicilio" && !direccion) {
        return mostrarError("Escribe la dirección de entrega.");
    }

    const servicio = servicioTipo.value
        ? {
              tipo: servicioTipo.value,
              cantidad: cantidadServicio,
              detalles: leerDetalles(),
              archivo: servicioArchivo.value.trim(),
          }
        : null;

    const total = totalCarrito();
    const pedido = {
        tipo: servicio && items.length ? "mixto" : servicio ? "servicio" : "producto",
        cliente: { nombre, telefono },
        entrega: { tipo: entrega, direccion },
        items,
        total,
        notas,
    };
    if (servicio) pedido.servicio = servicio;

    btnEnviar.disabled = true;

    try {
        const numero = await guardarPedido(pedido);

        const lineas = items.map((i) => `- ${i.cantidad} x ${i.nombre}`);
        if (servicio) {
            lineas.push(
                `- Servicio: ${textoSeleccionado(servicioTipo)} (${servicio.cantidad}), por cotizar`
            );
            servicio.detalles.forEach((d) => lineas.push(`   ${d.label}: ${d.valor}`));
        }
        const mensaje =
            `Hola, hice el pedido ${numero}.\n` +
            `Nombre: ${nombre}\n` +
            `${lineas.join("\n")}\n` +
            `Total de productos: ${formatoPrecio(total)}\n` +
            `Entrega: ${entrega === "domicilio" ? `a domicilio (${direccion})` : "recoger en tienda"}`;

        btnWhatsapp.href = `https://wa.me/${btnWhatsapp.dataset.numero}?text=${encodeURIComponent(mensaje)}`;
        numeroPedido.textContent = numero;

        vaciarCarrito();
        form.hidden = true;
        confirmacion.hidden = false;
        confirmacion.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
        console.error("Falló:", error.code, error.message);
        mostrarError("No pudimos enviar tu pedido. Intenta de nuevo.");
    } finally {
        btnEnviar.disabled = false;
    }
});

pintarCarrito();