// Organismo: indicador de vuelta/ronda, consigna y temporizador.
import { Temporizador } from '../../atomos/Temporizador/Temporizador.jsx';
import { IndicadorRonda } from '../../moleculas/IndicadorRonda/IndicadorRonda.jsx';
import { TarjetaConsigna } from '../../moleculas/TarjetaConsigna/TarjetaConsigna.jsx';
import './CabeceraRonda.css';

const COLOR_RONDA = { 1: 'amarillo', 2: 'fucsia', 3: 'celeste' };

export const CabeceraRonda = ({ partida, segundos }) => (
  <div className="cabecera-ronda">
    <div className="cabecera-ronda__fila">
      <IndicadorRonda vuelta={partida.vuelta} totalVueltas={partida.totalVueltas} ronda={partida.ronda} />
      <Temporizador segundos={segundos} />
    </div>
    <TarjetaConsigna ronda={partida.ronda} texto={partida.consigna} categoria={partida.categoria} color={COLOR_RONDA[partida.ronda]} />
  </div>
);
