// Molécula: cartel gigante que aparece de golpe cada vez que cambia "clave".
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { animarAnuncio } from '../../../animaciones/animarAnuncio.js';
import './AnuncioImpacto.css';

export const AnuncioImpacto = ({ texto, clave }) => {
  const cartel = useRef(null);
  useGSAP(() => {
    if (clave) animarAnuncio(cartel.current);
  }, [clave]);

  return (
    <div ref={cartel} className="anuncio-impacto" aria-live="assertive">
      <span className="anuncio-impacto__texto">{texto}</span>
    </div>
  );
};
