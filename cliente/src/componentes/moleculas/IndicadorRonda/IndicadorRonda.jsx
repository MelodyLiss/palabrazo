// Molécula: "Vuelta 1/2 · Ronda 2/3".
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import './IndicadorRonda.css';

export const IndicadorRonda = ({ vuelta, totalVueltas, ronda }) => (
  <div className="indicador-ronda">
    <Etiqueta color="blanco">Vuelta {vuelta}/{totalVueltas}</Etiqueta>
    {ronda > 0 && <Etiqueta color="naranja">Ronda {ronda}/3</Etiqueta>}
  </div>
);
