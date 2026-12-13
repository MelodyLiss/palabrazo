// Organismo: quién va listo (o ya propuso) durante la ronda. Con destacadoId (revelación),
// ese jugador va primero y en grande; los demás, chicos.
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { FichaJugadorRonda } from '../../moleculas/FichaJugadorRonda/FichaJugadorRonda.jsx';
import './EstadoJugadores.css';

const destacarPrimero = (jugadores, destacadoId) =>
  destacadoId ? [...jugadores].sort((a, b) => (b.id === destacadoId) - (a.id === destacadoId)) : jugadores;

const varianteDe = (jugadorId, destacadoId) => {
  if (!destacadoId) return 'normal';
  return jugadorId === destacadoId ? 'destacado' : 'chico';
};

export const EstadoJugadores = ({ titulo, jugadores, terminados, progreso, destacadoId, avisoDestacado }) => (
  <Caja className="estado-jugadores">
    <Titulo nivel={3}>{titulo}</Titulo>
    <ul className="estado-jugadores__lista">
      {destacarPrimero(jugadores, destacadoId).map((jugador) => (
        <FichaJugadorRonda
          key={jugador.id}
          jugador={jugador}
          terminado={terminados.includes(jugador.id)}
          progreso={progreso?.[jugador.id]}
          variante={varianteDe(jugador.id, destacadoId)}
          aviso={jugador.id === destacadoId ? avisoDestacado : undefined}
        />
      ))}
    </ul>
  </Caja>
);
