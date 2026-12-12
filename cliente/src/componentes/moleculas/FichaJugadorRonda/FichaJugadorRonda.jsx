// Molécula: avatar del jugador con su avance (puntos) y si ya terminó (✔).
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import './FichaJugadorRonda.css';

const Puntos = ({ cantidad, total }) => (
  <span className="ficha-jugador-ronda__puntos">
    {Array.from({ length: total }, (_, indice) => (
      <i key={indice} className={indice < cantidad ? 'lleno' : ''} />
    ))}
  </span>
);

export const FichaJugadorRonda = ({ jugador, terminado, progreso, totalProgreso = 3 }) => (
  <li className={`ficha-jugador-ronda ${terminado ? 'ficha-jugador-ronda--terminado' : ''} ${jugador.conectado ? '' : 'ficha-jugador-ronda--desconectado'}`}>
    <Avatar apodo={jugador.apodo} color={jugador.color} />
    <span className="ficha-jugador-ronda__apodo">{jugador.apodo}</span>
    {progreso !== undefined && <Puntos cantidad={progreso} total={totalProgreso} />}
    {terminado && <span className="ficha-jugador-ronda__marca">✔</span>}
  </li>
);
