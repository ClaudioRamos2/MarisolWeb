import { guardarPedido } from "./firebase.js";

window.probarPedido = async () => {
  try {
    const numero = await guardarPedido({
      tipo: "producto",
      cliente: { nombre: "Prueba", telefono: "9999-9999" },
      entrega: { tipo: "recoger" },
      items: [{ id: "cuaderno", nombre: "Cuaderno profesional", cantidad: 2, precio: 45 }],
      total: 90,
    });
    console.log("Pedido guardado:", numero);
  } catch (e) {
    console.error("Falló:", e.code, e.message);
  }
};