// Molécula: carta del jugador en turno. Boca abajo muestra "?"; al voltearse gira y muestra
// la respuesta con sus marcas. El giro es una transición CSS: solo se anima cuando cambia.
import { MarcaCirculo } from '../../atomos/MarcaCirculo/MarcaCirculo.jsx';
import { MarcaEstrella } from '../../atomos/MarcaEstrella/MarcaEstrella.jsx';
import './CartaVolteable.css';

export const CartaVolteable = ({ volteada, texto, circulo, estrella, actual, color = 'amarillo' }) => (
  <div className={`carta-volteable ${volteada ? 'carta-volteable--volteada' : ''} ${actual ? 'carta-volteable--actual' : ''}`}>
    <div className="carta-volteable__interior">
      <div className={`carta-volteable__dorso fondo-${color}`} aria-hidden={volteada}>?</div>
      <div className="carta-volteable__frente" aria-hidden={!volteada}>
        <span className="carta-volteable__texto">{texto}</span>
        {circulo && <MarcaCirculo />}
        {estrella && <MarcaEstrella />}
      </div>
    </div>
  </div>
);
