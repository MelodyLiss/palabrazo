// Molécula: una casilla del 3×3. Bloqueada (con su ronda y marcas), editable o deshabilitada.
import { MarcaCirculo } from '../../atomos/MarcaCirculo/MarcaCirculo.jsx';
import { MarcaEstrella } from '../../atomos/MarcaEstrella/MarcaEstrella.jsx';
import './CasillaTablero.css';

const COLOR_RONDA = { 1: 'amarillo', 2: 'fucsia', 3: 'celeste' };
const LARGO_TEXTO_CHICO = 14;

// Textos largos van con letra más chica para que entren en la casilla.
const claseLargo = (texto = '') => (texto.length > LARGO_TEXTO_CHICO ? 'casilla-tablero--texto-largo' : '');

const CasillaBloqueada = ({ texto, ronda, circulo, estrella, enRaya }) => (
  <div className={`casilla-tablero casilla-tablero--bloqueada ${enRaya ? 'casilla-tablero--en-raya' : ''} ${claseLargo(texto)}`} data-ronda={ronda}>
    <span className={`casilla-tablero__ronda fondo-${COLOR_RONDA[ronda]}`}>{ronda}</span>
    <span className="casilla-tablero__texto">{texto}</span>
    {circulo && <MarcaCirculo />}
    {estrella && <MarcaEstrella />}
  </div>
);

export const CasillaTablero = ({ bloqueada, valor = '', editable, alCambiar, numero, enRaya = false }) => {
  if (bloqueada) return <CasillaBloqueada {...bloqueada} enRaya={enRaya} />;
  return (
    <div className={`casilla-tablero ${valor ? 'casilla-tablero--con-texto' : ''} ${editable ? '' : 'casilla-tablero--apagada'} ${claseLargo(valor)}`}>
      {editable && <span className="casilla-tablero__estrella" aria-hidden="true">☆</span>}
      <textarea
        className="casilla-tablero__campo"
        value={valor}
        disabled={!editable}
        maxLength={60}
        placeholder={editable ? '…' : ''}
        aria-label={`Casilla ${numero}`}
        onChange={(evento) => alCambiar(evento.target.value)}
      />
    </div>
  );
};
