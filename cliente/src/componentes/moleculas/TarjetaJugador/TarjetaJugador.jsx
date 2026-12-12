// Molécula: jugador en la sala (avatar, apodo, anfitrión, conexión). Entra con golpe.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import { animarEntradaImpacto } from '../../../animaciones/animarEntradaImpacto.js';
import './TarjetaJugador.css';

export const TarjetaJugador = ({ jugador, esAnfitrion, esYo }) => {
  const tarjeta = useRef(null);
  useGSAP(() => animarEntradaImpacto(tarjeta.current), []);

  return (
    <li ref={tarjeta} className={`tarjeta-jugador ${jugador.conectado ? '' : 'tarjeta-jugador--desconectado'}`}>
      <Avatar apodo={jugador.apodo} color={jugador.color} />
      <span className="tarjeta-jugador__apodo">
        {jugador.apodo}
        {esYo && <small> (tú)</small>}
      </span>
      {esAnfitrion && <span className="tarjeta-jugador__corona" title="Anfitrión">👑</span>}
      {!jugador.conectado && <Etiqueta color="blanco">desconectado</Etiqueta>}
    </li>
  );
};
