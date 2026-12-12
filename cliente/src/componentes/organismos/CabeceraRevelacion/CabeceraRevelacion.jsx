// Organismo: vuelta/ronda, consigna de esa ronda y de quién es el turno.
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import { IndicadorRonda } from '../../moleculas/IndicadorRonda/IndicadorRonda.jsx';
import { TarjetaConsigna } from '../../moleculas/TarjetaConsigna/TarjetaConsigna.jsx';
import './CabeceraRevelacion.css';

const COLOR_RONDA = { 1: 'amarillo', 2: 'fucsia', 3: 'celeste' };

export const CabeceraRevelacion = ({ partida, presentador, esMiTurno }) => (
  <div className="cabecera-revelacion">
    <IndicadorRonda vuelta={partida.vuelta} totalVueltas={partida.totalVueltas} ronda={partida.revelacion.ronda} />
    <TarjetaConsigna ronda={partida.revelacion.ronda} texto={partida.revelacion.consigna} color={COLOR_RONDA[partida.revelacion.ronda]} />
    <div className="cabecera-revelacion__turno">
      <Avatar apodo={presentador?.apodo} color={presentador?.color} />
      <span>{esMiTurno ? '¡Te toca mostrar tus respuestas!' : `Respuestas de ${presentador?.apodo}`}</span>
    </div>
  </div>
);
