import pedidosPageData from './pages/pedidosPage.js';
import productosPageData from './pages/productosPage.js';
import globalData from './global.js';

export const getData = (page) => {
    let contextData = {};
    switch (page) {
        case '/pedidos.html':
            contextData = { ...pedidosPageData };
            break;
        case '/productos.html':
            contextData = { ...productosPageData };
            break;s
        default:
            contextData = { ...contextData };
    }
    return { ...contextData, ...getAllPageContext() };
};

function getAllPageContext() {
    return { ...globalData};
}