// Organismo: vuelta/ronda, consigna de esa ronda y cartel grande con el jugador en turno.
import { IndicadorRonda } from '../../moleculas/IndicadorRonda/IndicadorRonda.jsx';
import { TarjetaConsigna } from '../../moleculas/TarjetaConsigna/TarjetaConsigna.jsx';
import { CartelTurno } from '../../moleculas/CartelTurno/CartelTurno.jsx';
import './CabeceraRevelacion.css';

const COLOR_RONDA = { 1: 'amarillo', 2: 'fucsia', 3: 'celeste' };

export const CabeceraRevelacion = ({ partida, presentador, esMiTurno }) => (
  <div className="cabecera-revelacion">
    <IndicadorRonda vuelta={partida.vuelta} totalVueltas={partida.totalVueltas} ronda={partida.revelacion.ronda} />
    <TarjetaConsigna ronda={partida.revelacion.ronda} texto={partida.revelacion.consigna} categoria={partida.revelacion.categoria} color={COLOR_RONDA[partida.revelacion.ronda]} />
    <CartelTurno jugador={presentador} esMiTurno={esMiTurno} />
  </div>
);
