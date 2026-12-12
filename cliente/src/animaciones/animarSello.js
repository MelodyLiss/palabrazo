// Efecto "sello" para casillas que quedan bloqueadas al cerrar la ronda.
import { gsap } from 'gsap';

export const animarSello = (elementos) =>
  gsap.fromTo(
    elementos,
    { scale: 1.25, rotate: 6 },
    { scale: 1, rotate: 0, duration: 0.5, stagger: 0.06, ease: 'bounce.out' },
  );
