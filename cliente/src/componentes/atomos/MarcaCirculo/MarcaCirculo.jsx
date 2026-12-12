// Átomo: círculo de plumón azul que se dibuja solo encima de una respuesta.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { animarTrazo } from '../../../animaciones/animarTrazo.js';
import './MarcaCirculo.css';

export const MarcaCirculo = () => {
  const trazo = useRef(null);
  useGSAP(() => animarTrazo(trazo.current), []);

  return (
    <svg className="marca-circulo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Coincidencia">
      <path
        ref={trazo}
        d="M52 8 C 20 6, 4 30, 8 55 C 12 82, 45 95, 72 88 C 95 80, 98 45, 86 25 C 76 10, 52 4, 30 14"
        fill="none"
      />
    </svg>
  );
};
