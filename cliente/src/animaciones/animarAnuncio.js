// Anuncio a pantalla completa: entra de golpe, tiembla y sale volando.
import { gsap } from 'gsap';

export const animarAnuncio = (elemento) =>
  gsap
    .timeline()
    .set(elemento, { display: 'grid' })
    .fromTo(elemento, { scale: 4, rotate: -20, opacity: 0 }, { scale: 1, rotate: -6, opacity: 1, duration: 0.45, ease: 'back.out(2)' })
    .to(elemento, { keyframes: { x: [0, -10, 10, -6, 6, 0] }, duration: 0.35 })
    .to(elemento, { scale: 0.2, rotate: 25, opacity: 0, duration: 0.35, ease: 'back.in(2)', delay: 0.5 })
    .set(elemento, { display: 'none' });
