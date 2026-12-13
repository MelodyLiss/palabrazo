// Molécula: jugador en la sala (avatar, apodo, anfitrión, conexión). Entra con golpe.
// Si recibe alTocarAvatar (mi propia tarjeta), el avatar es un botón para cambiarlo.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import { animarEntradaImpacto } from '../../../animaciones/animarEntradaImpacto.js';
import './TarjetaJugador.css';

export const TarjetaJugador = ({ jugador, esAnfitrion, esYo, alTocarAvatar }) => {
  const tarjeta = useRef(null);
  useGSAP(() => animarEntradaImpacto(tarjeta.current), []);

  return (
    <li ref={tarjeta} className={`tarjeta-jugador ${jugador.conectado ? '' : 'tarjeta-jugador--desconectado'}`}>
      {alTocarAvatar ? (
        <button type="button" className="tarjeta-jugador__cambiar" onClick={alTocarAvatar} aria-label="Cambiar mi avatar">
          <Avatar apodo={jugador.apodo} color={jugador.color} avatar={jugador.avatar} />
          <span className="tarjeta-jugador__lapiz" aria-hidden="true">✏️</span>
        </button>
      ) : (
        <Avatar apodo={jugador.apodo} color={jugador.color} avatar={jugador.avatar} />
      )}
      <span className="tarjeta-jugador__apodo">
        {jugador.apodo}
        {esYo && <small> (tú)</small>}
      </span>
      {esAnfitrion && <span className="tarjeta-jugador__corona" title="Anfitrión">👑</span>}
      {!jugador.conectado && <Etiqueta color="blanco">desconectado</Etiqueta>}
    </li>
  );
};
