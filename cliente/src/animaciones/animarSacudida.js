// Sacudida rápida, para impactos o errores.
import { gsap } from 'gsap';

export const animarSacudida = (elemento) =>
  gsap.to(elemento, {
    keyframes: { x: [0, -14, 12, -8, 6, -3, 0], rotate: [0, -3, 3, -2, 1, 0, 0] },
    duration: 0.5,
    ease: 'power1.out',
  });
