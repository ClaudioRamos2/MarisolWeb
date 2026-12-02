const indexPageData = {
    hero: {
        titulo: "Todo para tus tareas, tu oficina y tus proyectos",
        subtitulo: "En Papelería Marisol encuentras útiles escolares, copias, impresiones, laminado y maquetas personalizadas en un solo lugar.",
        imagen: "logoapp.png",
        imagen_alt: "Logo de Papelería Marisol",
        boton_txt: "Hacer pedido",
        boton_uri: "pedidos.html",
        boton2_txt: "Ver productos",
        boton2_uri: "productos.html"
    },
    destacados_titulo: "¿Qué ofrecemos?",
    destacados_subtitulo: "Servicios y productos pensados para estudiantes, docentes y oficinas.",
    destacados: [
        {
            "icono": "✏️",
            "titulo": "Útiles escolares",
            "descripcion": "Lápices, cuadernos, colores y todo lo necesario para el año escolar."
        },
        {
            "icono": "🖨️",
            "titulo": "Copias e impresiones",
            "descripcion": "Impresiones y trabajos de secretaría rápidos y a buen precio."
        },
        {
            "icono": "📐",
            "titulo": "Maquetas personalizadas",
            "descripcion": "Maquetas escolares hechas a la medida de cada proyecto."
        },
        {
            "icono": "📚",
            "titulo": "Encuadernado y laminado",
            "descripcion": "Protege y presenta tus documentos con acabado profesional."
        }
    ],
    pricing_titulo: "Nuestros paquetes",
    pricing_subtitulo: "Elige el paquete que mejor se ajuste a lo que necesitas.",
    pricingCards: [
        {
            "card_img": "/producto_01.svg",
            "card_img_alt": "Útiles del paquete escolar básico",
            "card_title": "Paquete Escolar Básico",
            "card_description": "Lápices, bolígrafos, borrador y sacapuntas para empezar las clases.",
            "card_price": "L250.00",
            "card_cta_uri": "pedidos.html",
            "card_cta_txt": "Pedir paquete",
            "card_class": ""
        },
        {
            "card_img": "/producto_02.svg",
            "card_img_alt": "Útiles del paquete escolar completo",
            "card_title": "Paquete Escolar Completo",
            "card_description": "Todo lo del paquete básico más cuadernos, colores, regla y pegamento.",
            "card_price": "L550.00",
            "card_cta_uri": "pedidos.html",
            "card_cta_txt": "Pedir paquete",
            "card_class": "suggested"
        },
        {
            "card_img": "/producto_03.svg",
            "card_img_alt": "Artículos del paquete de oficina",
            "card_title": "Paquete Oficina",
            "card_description": "Resmas, folders, grapas y marcadores para el trabajo diario.",
            "card_price": "L800.00",
            "card_cta_uri": "pedidos.html",
            "card_cta_txt": "Pedir paquete",
            "card_class": ""
        }
    ]
};

export default indexPageData;