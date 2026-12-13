// Átomo: cuenta regresiva en un globo de cómic; late cuando quedan 10 s o menos.
import { useEffect, useRef } from 'react';
import { animarLatido } from '../../../animaciones/animarLatido.js';
import { reproducirSonido } from '../../../sonidos/reproducirSonido.js';
import { FormaExplosion } from '../FormaExplosion/FormaExplosion.jsx';
import './Temporizador.css';

const URGENTE = 10;

export const Temporizador = ({ segundos }) => {
  const globo = useRef(null);
  const urgente = segundos !== null && segundos <= URGENTE;

  useEffect(() => {
    if (!urgente) return;
    animarLatido(globo.current);
    if (segundos > 0) reproducirSonido('tic');
  }, [segundos, urgente]);

  if (segundos === null) return null;
  return (
    <div ref={globo} className={`temporizador ${urgente ? 'temporizador--urgente' : ''}`} aria-live="polite">
      <FormaExplosion color={urgente ? 'rojo' : 'amarillo'} />
      {segundos}
    </div>
  );
};
