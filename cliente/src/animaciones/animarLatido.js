// Latido corto (para el temporizador cuando queda poco tiempo).
import { gsap } from 'gsap';

export const animarLatido = (elemento) =>
  gsap.fromTo(elemento, { scale: 1.35 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
