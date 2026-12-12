// Entrada tipo golpe de cómic: cae girando y rebota con sacudida.
import { gsap } from 'gsap';

export const animarEntradaImpacto = (elementos, retraso = 0) =>
  gsap.from(elementos, {
    scale: 3,
    rotate: -25,
    opacity: 0,
    duration: 0.6,
    delay: retraso,
    stagger: 0.12,
    ease: 'back.out(2.5)',
  });
