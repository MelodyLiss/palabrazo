// Las dos cartas del duelo entran desde los lados y chocan en el centro.
import { gsap } from 'gsap';

export const animarChoque = (escenario) => {
  const [izquierda, derecha] = escenario.querySelectorAll('.duelo-coincidencia__lado');
  const vs = escenario.querySelector('.duelo-coincidencia__vs');
  return gsap
    .timeline()
    .from(izquierda, { x: -300, rotate: -20, opacity: 0, duration: 0.4, ease: 'power3.in' })
    .from(derecha, { x: 300, rotate: 20, opacity: 0, duration: 0.4, ease: 'power3.in' }, '<')
    .from(vs, { scale: 0, rotate: 180, duration: 0.4, ease: 'back.out(3)' })
    .to(escenario, { keyframes: { x: [0, -8, 8, -4, 0] }, duration: 0.3 }, '<');
};
