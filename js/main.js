import Grainient from './grainient.js';

new Grainient(document.getElementById('hero-grainient'), {
    color1: '#1c2018',
    color2: '#333a2a',
    color3: '#0d0f0b',
    timeSpeed: 0.25,
    colorBalance: 0,
    warpStrength: 1,
    warpFrequency: 5,
    warpSpeed: 2,
    warpAmplitude: 50,
    blendAngle: 0,
    blendSoftness: 0.05,
    rotationAmount: 500,
    noiseScale: 2,
    grainAmount: 0.1,
    grainScale: 2,
    grainAnimated: false,
    contrast: 1.5,
    gamma: 1,
    saturation: 1,
    centerX: 0,
    centerY: 0,
    zoom: 0.9
});

// Configurar IntersectionObserver para revelar os cards de projeto na tela ao scrollar
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -8% 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        observer.observe(el);
    });

    // Auto-scroll showcase: calcula o translateY exato para rolar até o fim da imagem
    document.querySelectorAll('.scroll-showcase').forEach((container) => {
        const img = container.querySelector('.scroll-showcase-img');

        const update = () => {
            const containerH = container.clientHeight;
            const imgH = img.naturalHeight * (container.clientWidth / img.naturalWidth);
            const travel = imgH - containerH;
            if (travel > 0) {
                const pct = (travel / imgH * 100).toFixed(2);
                container.style.setProperty('--scroll-travel', `-${pct}%`);
            }
        };

        if (img.complete) {
            update();
        } else {
            img.addEventListener('load', update);
        }

        window.addEventListener('resize', update);
    });
});

