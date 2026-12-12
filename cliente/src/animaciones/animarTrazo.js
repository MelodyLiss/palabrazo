// Dibuja un trazo SVG como si fuera a mano con plumón.
import { gsap } from 'gsap';

export const animarTrazo = (trazo, retraso = 0) => {
  const largo = trazo.getTotalLength();
  return gsap.fromTo(
    trazo,
    { strokeDasharray: largo, strokeDashoffset: largo },
    { strokeDashoffset: 0, duration: 0.6, delay: retraso, ease: 'power2.inOut' },
  );
};
