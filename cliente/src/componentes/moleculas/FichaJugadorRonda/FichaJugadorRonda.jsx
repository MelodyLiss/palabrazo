// Molécula: avatar del jugador con su avance (puntos) y si ya terminó (✔).
// Variante "destacado" (grande, en su color) para quien muestra sus cartas; "chico" para el resto.
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import './FichaJugadorRonda.css';

const Puntos = ({ cantidad, total }) => (
  <span className="ficha-jugador-ronda__puntos">
    {Array.from({ length: total }, (_, indice) => (
      <i key={indice} className={indice < cantidad ? 'lleno' : ''} />
    ))}
  </span>
);

export const FichaJugadorRonda = ({ jugador, terminado, progreso, totalProgreso = 3, variante = 'normal', aviso }) => (
  <li className={`ficha-jugador-ronda ficha-jugador-ronda--${variante} ${variante === 'destacado' ? `fondo-${jugador.color}` : ''} ${terminado ? 'ficha-jugador-ronda--terminado' : ''} ${jugador.conectado ? '' : 'ficha-jugador-ronda--desconectado'}`}>
    <Avatar apodo={jugador.apodo} color={jugador.color} avatar={jugador.avatar} />
    <span className="ficha-jugador-ronda__apodo">
      {aviso && <small className="ficha-jugador-ronda__aviso">{aviso}</small>}
      {jugador.apodo}
    </span>
    {progreso !== undefined && <Puntos cantidad={progreso} total={totalProgreso} />}
    {terminado && <span className="ficha-jugador-ronda__marca">✔</span>}
  </li>
);
