const indexPageData = {
            hero: {
        marca: "Papelería Marisol",
        titulo: "Tu papelería de confianza, ahora también en línea",
        subtitulo: "Papelería, cosméticos, golosinas, ropa, tecnología y servicios secretariales en un solo lugar. Consulta lo que necesitas y haz tu pedido desde aquí.",
        imagen: "logoapp.png",
        imagen_alt: "Logo de Papelería Marisol",
        fondo: "https://raw.githubusercontent.com/GeorgeJJR/Fotos/main/marisolweb/fachada.jpeg",
        fondo_alt: "Fachada del local de Papelería Marisol",
        boton_txt: "¡Contáctanos!",
        boton_uri: "contactos.html",
        boton2_txt: "Ver productos",
        boton2_uri: "productos.html",
        categorias: [
            { "icono": "✏️", "nombre": "Papelería y útiles" },
            { "icono": "💄", "nombre": "Cosméticos" },
            { "icono": "🍬", "nombre": "Golosinas" },
            { "icono": "💊", "nombre": "Medicamentos" },
            { "icono": "👕", "nombre": "Ropa y chancletas" },
            { "icono": "🔌", "nombre": "Accesorios tecnológicos" },
            { "icono": "🖨️", "nombre": "Servicios secretariales" },
            { "icono": "📄", "nombre": "Currículos" }
        ]
    },
    destacados_titulo: "¿Qué ofrecemos?",
    destacados_subtitulo: "Una gran variedad de productos y servicios en un solo lugar.",
    destacados: [
        {
            "icono": "✏️",
            "titulo": "Papelería y útiles",
            "descripcion": "Artículos de papelería para la escuela, la oficina y el hogar."
        },
        {
            "icono": "💄",
            "titulo": "Cosméticos y golosinas",
            "descripcion": "Cosméticos, golosinas y variedades para toda ocasión."
        },
        {
            "icono": "🔌",
            "titulo": "Accesorios tecnológicos",
            "descripcion": "Accesorios tecnológicos para tu celular y tu computadora."
        },
        {
            "icono": "🖨️",
            "titulo": "Servicios secretariales",
            "descripcion": "Trabajos de secretaría y elaboración de currículos."
        }
    ],
    pricing_titulo: "Servicios y productos destacados",
    pricing_subtitulo: "Pregúntanos por lo que necesitas y confirma la disponibilidad antes de venir.",
        pricingCards: [
        {
            "card_img": "/producto_01.svg",
            "card_img_alt": "Útiles de papelería",
            "card_title": "Papelería y útiles",
            "card_description": "Consulta nuestro catálogo y revisa si el producto que buscas está disponible.",
            "card_price": "Ver catálogo",
            "card_cta_uri": "productos.html",
            "card_cta_txt": "Ver productos",
            "card_class": ""
        },
        {
            "card_img": "/producto_02.svg",
            "card_img_alt": "Pedido de productos",
            "card_title": "Haz tu pedido",
            "card_description": "Pide tus productos desde la página y nosotros te confirmamos la disponibilidad.",
            "card_price": "Sin salir de casa",
            "card_cta_uri": "pedidos.html",
            "card_cta_txt": "Hacer pedido",
            "card_class": "suggested"
        },
        {
            "card_img": "/producto_03.svg",
            "card_img_alt": "Documentos de secretaría y currículos",
            "card_title": "Currículos y secretaría",
            "card_description": "Elaboramos tu currículo y realizamos trabajos de secretaría para estudiantes y oficinas.",
            "card_price": "Conoce los servicios",
            "card_cta_uri": "servicios.html",
            "card_cta_txt": "Ver servicios",
            "card_class": ""
        }
    ]
};

export default indexPageData;