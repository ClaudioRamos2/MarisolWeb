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