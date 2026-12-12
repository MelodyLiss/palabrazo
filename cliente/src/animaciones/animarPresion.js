// Efecto "aplastado" al presionar un elemento.
import { gsap } from 'gsap';

export const animarPresion = (elemento) =>
  gsap.fromTo(
    elemento,
    { scale: 0.9, rotate: -2 },
    { scale: 1, rotate: 0, duration: 0.4, ease: 'elastic.out(1.2, 0.4)' },
  );
