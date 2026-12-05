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

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCerrar = document.getElementById('lightboxCerrar');

document.querySelectorAll('.servicio-imagen img').forEach((img) => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('activo');
    });
});

const cerrarLightbox = () => lightbox.classList.remove('activo');

lightboxCerrar.addEventListener('click', cerrarLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) cerrarLightbox();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarLightbox();
});