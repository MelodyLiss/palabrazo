// Cuenta un número desde 0 hasta su valor final (marcador tipo máquina).
import { gsap } from 'gsap';

export const animarConteo = (elemento, valorFinal, retraso = 0) => {
  const contador = { valor: 0 };
  return gsap.to(contador, {
    valor: valorFinal,
    duration: 1,
    delay: retraso,
    ease: 'power2.out',
    onUpdate: () => {
      elemento.textContent = Math.round(contador.valor);
    },
    // Si la animación se corta, el número queda igual en su valor final.
    onInterrupt: () => {
      elemento.textContent = valorFinal;
    },
  });
};
