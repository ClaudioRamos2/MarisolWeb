import pedidosPageData from './pages/pedidosPage.js';
import productosPageData from './pages/productosPage.js';
import globalData from './global.js';
import contactosPageData from './pages/contactosPage.js';
import galeriaPageData from './pages/galeriaPage.js';
export const getData = (page) => {
    let contextData = {};
    switch (page) {
        case '/pedidos.html':
            contextData = { ...pedidosPageData };
            break;
        case '/productos.html':
            contextData = { ...productosPageData };
            break;
        case '/contactos.html':
            contextData = { ...contactosPageData };
            break;
        case '/galeria.html':
            contextData = { ...galeriaPageData };
            break;
        default:
            contextData = { ...contextData };
    }
    return { ...contextData, ...getAllPageContext() };
};

function getAllPageContext() {
    return { ...globalData};
}