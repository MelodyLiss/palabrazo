// Molécula: cartel grande con el nombre de quien muestra sus respuestas, en su color.
// Entra de golpe cada vez que cambia el jugador en turno.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import { animarEntradaImpacto } from '../../../animaciones/animarEntradaImpacto.js';
import './CartelTurno.css';

export const CartelTurno = ({ jugador, esMiTurno }) => {
  const cartel = useRef(null);
  useGSAP(() => animarEntradaImpacto(cartel.current), { dependencies: [jugador?.id], revertOnUpdate: true });

  return (
    <div ref={cartel} className={`cartel-turno fondo-${jugador?.color ?? 'amarillo'}`}>
      {jugador && <Avatar apodo={jugador.apodo} color={jugador.color} avatar={jugador.avatar} tamano="grande" />}
      <span className="cartel-turno__etiqueta">{esMiTurno ? '¡Te toca!' : 'Turno de'}</span>
      <strong className="cartel-turno__nombre">{esMiTurno ? 'Tus respuestas' : jugador?.apodo}</strong>
    </div>
  );
};
