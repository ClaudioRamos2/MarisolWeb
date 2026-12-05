const tarjetas = document.querySelectorAll('.servicio-card');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

tarjetas.forEach((tarjeta, i) => {
    tarjeta.style.transitionDelay = `${(i % 3) * 0.1}s`;
    observador.observe(tarjeta);
});