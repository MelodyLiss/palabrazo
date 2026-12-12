// Organismo: quién va listo (o ya propuso) durante la ronda.
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { FichaJugadorRonda } from '../../moleculas/FichaJugadorRonda/FichaJugadorRonda.jsx';
import './EstadoJugadores.css';

export const EstadoJugadores = ({ titulo, jugadores, terminados, progreso }) => (
  <Caja className="estado-jugadores">
    <Titulo nivel={3}>{titulo}</Titulo>
    <ul className="estado-jugadores__lista">
      {jugadores.map((jugador) => (
        <FichaJugadorRonda
          key={jugador.id}
          jugador={jugador}
          terminado={terminados.includes(jugador.id)}
          progreso={progreso?.[jugador.id]}
        />
      ))}
    </ul>
  </Caja>
);
