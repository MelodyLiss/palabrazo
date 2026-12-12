// Molécula: respuesta en formato tarjeta grande (revelación). Puede elegirse con un clic.
import { MarcaCirculo } from '../../atomos/MarcaCirculo/MarcaCirculo.jsx';
import { MarcaEstrella } from '../../atomos/MarcaEstrella/MarcaEstrella.jsx';
import './CartaRespuesta.css';

export const CartaRespuesta = ({ texto, circulo, estrella, elegible, elegida, alElegir, color = 'crema' }) => {
  const clases = [
    'carta-respuesta',
    `carta-respuesta--${color}`,
    elegible && 'carta-respuesta--elegible',
    elegida && 'carta-respuesta--elegida',
  ].filter(Boolean).join(' ');

  return (
    <button type="button" className={clases} disabled={!elegible} onClick={alElegir} aria-pressed={elegida}>
      <span className="carta-respuesta__texto">{texto}</span>
      {circulo && <MarcaCirculo />}
      {estrella && <MarcaEstrella />}
    </button>
  );
};
