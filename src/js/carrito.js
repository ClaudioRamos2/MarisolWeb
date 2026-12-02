const CLAVE = "carrito_marisol";

export function obtenerCarrito() {
    try {
        return JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch {
        return [];
    }
}

function guardarCarrito(items) {
    localStorage.setItem(CLAVE, JSON.stringify(items));
}

export function agregarAlCarrito({ id, nombre, precio }) {
    const items = obtenerCarrito();
    const existente = items.find((item) => item.id === id);

    if (existente) {
        existente.cantidad += 1;
    } else {
        items.push({ id, nombre, cantidad: 1, precio });
    }

    guardarCarrito(items);
    return items;
}

export function cambiarCantidad(id, delta) {
    const items = obtenerCarrito();
    const item = items.find((i) => i.id === id);
    if (!item) return items;

    item.cantidad += delta;
    const resultado = item.cantidad > 0 ? items : items.filter((i) => i.id !== id);
    guardarCarrito(resultado);
    return resultado;
}

export function quitarDelCarrito(id) {
    const items = obtenerCarrito().filter((i) => i.id !== id);
    guardarCarrito(items);
    return items;
}

export function vaciarCarrito() {
    guardarCarrito([]);
}

export function totalCarrito() {
    return obtenerCarrito().reduce((suma, i) => suma + i.precio * i.cantidad, 0);
}

export function formatoPrecio(numero) {
    return `L${numero.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

