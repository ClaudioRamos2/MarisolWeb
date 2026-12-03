const tamanosHoja = [
    {
        "valor": "carta",
        "texto": "Carta",
    },
    {
        "valor": "oficio",
        "texto": "Oficio",
    },
    {
        "valor": "doble-carta",
        "texto": "Doble carta",
    }
];

const colores = [
    {
        "valor": "bn",
        "texto": "Blanco y negro",
    },
    {
        "valor": "color",
        "texto": "A color",
    }
];

const campoTamano = { "id": "tamano", "label": "Tamaño", "tipo": "select", "opciones": tamanosHoja };
const campoColor = { "id": "color", "label": "Color", "tipo": "select", "opciones": colores };
const campoCaras = {
    "id": "caras",
    "label": "Caras",
    "tipo": "select",
    "opciones": [
        { "valor": "una", "texto": "Una cara" },
        { "valor": "ambas", "texto": "Ambas caras" },
    ],
};
const campoFecha = { "id": "fecha", "label": "Fecha de entrega", "tipo": "date" };
const campoDescripcion = { "id": "descripcion", "label": "Descripción", "tipo": "text", "placeholder": "Cuéntanos qué necesitas" };

const pedidosPageData = {
    "pagina_titulo": "Pedidos",
    "titulo": "Haz tu pedido",
    "subtitulo": "Revisa tu carrito, pide un servicio y te confirmamos por WhatsApp.",

    "carrito_titulo": "1. Tu carrito",
    "carrito_vacio_texto": "Aún no has agregado productos.",
    "carrito_vacio_link_txt": "Ver productos",
    "carrito_vacio_link_uri": "productos.html",

    "servicio_titulo": "2. Servicio (opcional)",
    "servicio_tipo_label": "Tipo de servicio",
    "servicio_tipo_placeholder": "Ninguno",
    "servicio_cantidad_label": "Cantidad",
    "servicio_cantidad_placeholder": "50",
    "servicio_archivo_label": "Enlace del archivo",
    "servicio_archivo_placeholder": "Enlace de Drive, o escribe que lo enviarás por WhatsApp",
    "servicio_tipos": [
        {
            "valor": "manualidades",
            "texto": "Manualidades",
            "campos": [
                {
                    "id": "trabajo",
                    "label": "Tipo de trabajo",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "cartel", "texto": "Cartel" },
                        { "valor": "decoracion", "texto": "Decoración" },
                        { "valor": "proyecto", "texto": "Proyecto escolar" },
                        { "valor": "otro", "texto": "Otro" },
                    ],
                },
                campoDescripcion,
                campoFecha,
            ],
        },
        {
            "valor": "impresiones",
            "texto": "Impresiones",
            "campos": [campoTamano, campoColor, campoCaras],
        },
        {
            "valor": "copias",
            "texto": "Copias",
            "campos": [campoTamano, campoColor, campoCaras],
        },
        {
            "valor": "forrado",
            "texto": "Forrado",
            "campos": [
                {
                    "id": "articulo",
                    "label": "Qué vas a forrar",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "cuadernos", "texto": "Cuadernos" },
                        { "valor": "libros", "texto": "Libros" },
                    ],
                },
                {
                    "id": "material",
                    "label": "Material",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "plastico", "texto": "Plástico transparente" },
                        { "valor": "plastico-color", "texto": "Plástico de color" },
                        { "valor": "papel", "texto": "Papel" },
                    ],
                },
            ],
        },
        {
            "valor": "laminado",
            "texto": "Laminado",
            "campos": [
                {
                    "id": "tamano",
                    "label": "Tamaño",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "credencial", "texto": "Credencial" },
                        { "valor": "carta", "texto": "Carta" },
                        { "valor": "oficio", "texto": "Oficio" },
                    ],
                },
                {
                    "id": "acabado",
                    "label": "Acabado",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "brillante", "texto": "Brillante" },
                        { "valor": "mate", "texto": "Mate" },
                    ],
                },
            ],
        },
        {
            "valor": "secretariales",
            "texto": "Trabajos secretariales",
            "campos": [
                {
                    "id": "trabajo",
                    "label": "Tipo de trabajo",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "digitacion", "texto": "Digitación de documento" },
                        { "valor": "formato", "texto": "Formato o diseño de documento" },
                        { "valor": "tablas", "texto": "Tablas o Excel" },
                        { "valor": "otro", "texto": "Otro" },
                    ],
                },
                { "id": "paginas", "label": "Número de páginas", "tipo": "number", "placeholder": "5" },
                campoFecha,
            ],
        },
        {
            "valor": "maquetas",
            "texto": "Maquetas",
            "campos": [
                {
                    "id": "tipo",
                    "label": "Tipo de maqueta",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "escolar", "texto": "Escolar" },
                        { "valor": "ciencias", "texto": "Feria de ciencias" },
                        { "valor": "arquitectonica", "texto": "Arquitectónica" },
                        { "valor": "otra", "texto": "Otra" },
                    ],
                },
                {
                    "id": "material",
                    "label": "Material",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "carton", "texto": "Cartón" },
                        { "valor": "foami", "texto": "Foami" },
                        { "valor": "madera", "texto": "Madera" },
                        { "valor": "otro", "texto": "Otro" },
                    ],
                },
                { "id": "medidas", "label": "Medidas aproximadas", "tipo": "text", "placeholder": "30 x 40 cm" },
                campoFecha,
            ],
        },
        {
            "valor": "trifolios",
            "texto": "Trifolios",
            "campos": [
                {
                    "id": "diseno",
                    "label": "Diseño",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "propio", "texto": "Ya tengo el diseño" },
                        { "valor": "nuevo", "texto": "Necesito que lo diseñen" },
                    ],
                },
                {
                    "id": "papel",
                    "label": "Papel",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "bond", "texto": "Bond" },
                        { "valor": "couche", "texto": "Couché" },
                    ],
                },
                campoColor,
            ],
        },
        {
            "valor": "cv",
            "texto": "CV",
            "campos": [
                {
                    "id": "situacion",
                    "label": "Tipo",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "nuevo", "texto": "Primer CV" },
                        { "valor": "actualizacion", "texto": "Actualización" },
                    ],
                },
                {
                    "id": "idioma",
                    "label": "Idioma",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "es", "texto": "Español" },
                        { "valor": "en", "texto": "Inglés" },
                    ],
                },
                {
                    "id": "entrega",
                    "label": "Formato de entrega",
                    "tipo": "select",
                    "opciones": [
                        { "valor": "digital", "texto": "Digital (PDF)" },
                        { "valor": "impreso", "texto": "Impreso" },
                        { "valor": "ambos", "texto": "Digital e impreso" },
                    ],
                },
            ],
        },
    ],

    "datos_titulo": "3. Tus datos",
    "nombre_label": "Nombre completo",
    "nombre_placeholder": "Tu nombre",
    "telefono_label": "Teléfono",
    "telefono_placeholder": "9999-9999",
    "entrega_label": "Entrega",
    "entrega_opciones": [
        {
            "valor": "recoger",
            "texto": "Recoger en tienda",
            "checked": true,
        },
        {
            "valor": "domicilio",
            "texto": "A domicilio",
            "checked": false,
        }
    ],
    "direccion_label": "Dirección",
    "direccion_placeholder": "Colonia, calle y referencias",
    "notas_label": "Notas",
    "notas_placeholder": "Algo más que debamos saber de tu pedido",

    "resumen_titulo": "Resumen",
    "resumen_total_label": "Total",
    "resumen_total_inicial": "L0.00",
    "resumen_nota": "Pagas al recoger o recibir tu pedido.",
    "enviar_txt": "Enviar pedido",

    "confirmacion_titulo": "Pedido recibido",
    "confirmacion_texto": "Guarda tu número de pedido:",
    "whatsapp_btn_txt": "Avisar por WhatsApp",
    "whatsapp_numero": "504XXXXXXXX"
}



export default pedidosPageData;