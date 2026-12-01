const pedidosPageData = {
    productos: [
        {
            "producto_id": "cuaderno-profesional",
            "producto_img": "https://placehold.co/80x80",
            "producto_img_alt": "Cuaderno profesional",
            "producto_nombre": "Cuaderno profesional",
            "producto_precio": 45,
            "producto_precio_txt": "L45.00"
        },
        {
            "producto_id": "lapices-x12",
            "producto_img": "https://placehold.co/80x80",
            "producto_img_alt": "Caja de lápices x12",
            "producto_nombre": "Caja de lápices x12",
            "producto_precio": 60,
            "producto_precio_txt": "L60.00"
        },
        {
            "producto_id": "regla-30cm",
            "producto_img": "https://placehold.co/80x80",
            "producto_img_alt": "Regla 30 cm",
            "producto_nombre": "Regla 30 cm",
            "producto_precio": 15,
            "producto_precio_txt": "L15.00"
        }
    ],
    servicio_tipos: [
        { "valor": "impresiones", "texto": "Impresiones" },
        { "valor": "copias", "texto": "Copias" },
        { "valor": "maquetas", "texto": "Maquetas" }
    ],
    servicio_tamanos: [
        { "valor": "carta", "texto": "Carta" },
        { "valor": "oficio", "texto": "Oficio" },
        { "valor": "doble-carta", "texto": "Doble carta" }
    ],
    servicio_colores: [
        { "valor": "bn", "texto": "Blanco y negro" },
        { "valor": "color", "texto": "A color" }
    ],
    entrega_opciones: [
        { "valor": "recoger", "texto": "Recoger en tienda", "checked": true },
        { "valor": "domicilio", "texto": "A domicilio", "checked": false }
    ],
    whatsapp_numero: "504XXXXXXXX"
};

export default pedidosPageData;