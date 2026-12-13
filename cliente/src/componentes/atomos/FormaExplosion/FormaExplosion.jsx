// Átomo: fondo con forma de explosión de cómic, con borde negro y sombra dura de verdad
// (con clip-path el borde y la sombra quedaban cortados). Va detrás del contenido de su padre.
import './FormaExplosion.css';

const PUNTAS = '50,0 61,18 82,10 78,32 100,40 82,55 95,78 70,75 62,100 48,82 30,98 27,75 3,78 16,56 0,38 21,30 16,8 38,17';

export const FormaExplosion = ({ color = 'amarillo' }) => (
  <svg className={`forma-explosion forma-explosion--${color}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <polygon points={PUNTAS} />
  </svg>
);
