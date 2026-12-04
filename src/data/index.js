import pedidosPageData from './pages/pedidosPage.js';
import productosPageData from './pages/productosPage.js';
import globalData from './global.js';
import contactosPageData from './pages/contactosPage.js';
import galeriaPageData from './pages/galeriaPage.js';
import indexPageData from './pages/indexPage.js';
import nosotrosPageData from './pages/nosotrosPage.js';
import serviciosPageData from './pages/serviciosPage.js';
import blogPageData from './pages/blogPage.js';
import testimoniosPageData from './pages/testimoniosPage.js';
import preguntasPageData from './pages/preguntasPage.js';
export const getData = (page) => {
    let contextData = {};
    switch (page) {
        case '/index.html':
            contextData = { ...indexPageData };
            break;
        case '/nosotros.html':
            contextData = { ...nosotrosPageData };
            break;
        case '/pedidos.html':
            contextData = { ...pedidosPageData };
            break;
        case '/productos.html':
            contextData = { ...productosPageData };
            break;
        case '/servicios.html':
            contextData = { ...serviciosPageData };
            break;
        case '/contactos.html':
            contextData = { ...contactosPageData };
            break;
        case '/galeria.html':
            contextData = { ...galeriaPageData };
            break;
        case '/blog.html':
            contextData = { ...blogPageData };
            break;
        case '/testimonios.html':
            contextData = { ...testimoniosPageData };
            break;
        case '/preguntas.html':
            contextData = { ...preguntasPageData };
            break;
        default:
            contextData = { ...contextData };
    }
    return { ...contextData, ...getAllPageContext() };
};

function getAllPageContext() {
    return { ...globalData };
}