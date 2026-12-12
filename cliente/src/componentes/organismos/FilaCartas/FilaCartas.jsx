// Organismo: fila de respuestas con un rótulo (las del jugador en turno o las mías).
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { CartaRespuesta } from '../../moleculas/CartaRespuesta/CartaRespuesta.jsx';
import './FilaCartas.css';

export const FilaCartas = ({ titulo, cartas, elegible = false, casillaElegida, alElegir, color }) => (
  <section className="fila-cartas">
    <Titulo nivel={3} color="blanco">{titulo}</Titulo>
    <div className="fila-cartas__cartas">
      {cartas.map((carta) => (
        <CartaRespuesta
          key={carta.casilla}
          {...carta}
          color={color}
          elegible={elegible}
          elegida={carta.casilla === casillaElegida}
          alElegir={() => alElegir?.(carta.casilla)}
        />
      ))}
    </div>
  </section>
);
