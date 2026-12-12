// Si la persona pidió "reducir movimiento" en su sistema, las animaciones terminan casi al instante.
import { gsap } from 'gsap';

const ACELERACION = 20;

export const respetarMovimientoReducido = () => {
  const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
  const aplicar = () => gsap.globalTimeline.timeScale(consulta.matches ? ACELERACION : 1);
  aplicar();
  consulta.addEventListener('change', aplicar);
};
