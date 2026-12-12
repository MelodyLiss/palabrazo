// Estrellas que salen disparadas desde el centro en todas direcciones (efecto "¡WOW!").
import { gsap } from 'gsap';

const DISTANCIA_MINIMA = 140;
const DISTANCIA_EXTRA = 160;

export const animarEstallidoEstrellas = (chispas) =>
  gsap.fromTo(
    chispas,
    { x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 },
    {
      x: (indice, _, lista) => Math.cos((indice / lista.length) * Math.PI * 2) * (DISTANCIA_MINIMA + Math.random() * DISTANCIA_EXTRA),
      y: (indice, _, lista) => Math.sin((indice / lista.length) * Math.PI * 2) * (DISTANCIA_MINIMA + Math.random() * DISTANCIA_EXTRA),
      scale: () => 0.8 + Math.random() * 1.2,
      rotate: () => gsap.utils.random(-360, 360),
      opacity: 0,
      duration: 1.3,
      delay: 0.25,
      ease: 'power3.out',
    },
  );
