// Molécula: cartel gigante que aparece de golpe cada vez que cambia "clave".
// Variante "estrella": colores especiales y estrellas que estallan alrededor (¡WOW!).
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { animarAnuncio } from '../../../animaciones/animarAnuncio.js';
import { ocultarOtrosAnuncios } from '../../../animaciones/ocultarOtrosAnuncios.js';
import { animarEstallidoEstrellas } from '../../../animaciones/animarEstallidoEstrellas.js';
import './AnuncioImpacto.css';

const CANTIDAD_CHISPAS = 14;

export const AnuncioImpacto = ({ texto, clave, variante = 'normal' }) => {
  const cartel = useRef(null);
  useGSAP(() => {
    if (!clave) return;
    ocultarOtrosAnuncios(cartel.current);
    animarAnuncio(cartel.current);
    if (variante === 'estrella') animarEstallidoEstrellas(cartel.current.querySelectorAll('.anuncio-impacto__chispa'));
  }, [clave]);

  return (
    <div ref={cartel} className={`anuncio-impacto anuncio-impacto--${variante}`} aria-live="assertive">
      {variante === 'estrella' &&
        Array.from({ length: CANTIDAD_CHISPAS }, (_, indice) => (
          <span key={indice} className="anuncio-impacto__chispa" aria-hidden="true">★</span>
        ))}
      <span className="anuncio-impacto__texto">{texto}</span>
    </div>
  );
};
