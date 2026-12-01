import pedidosPageData from './pages/pedidosPage.js';

export const getData = (page) => {
    let contextData = {};
    switch (page) {
        case '/pedidos.html':
            contextData = { ...pedidosPageData };
            break;
        default:
            contextData = { ...contextData };
    }
    return { ...contextData, ...getAllPageContext() };
};

function getAllPageContext() {
    return {};
}