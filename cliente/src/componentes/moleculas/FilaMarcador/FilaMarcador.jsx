// Molécula: una fila del marcador (posición, jugador, lo ganado en la vuelta y el total).
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import './FilaMarcador.css';

export const FilaMarcador = ({ posicion, jugador, total, ganado, detalleVueltas }) => (
  <li className={`fila-marcador ${posicion === 1 ? 'fila-marcador--primero' : ''}`}>
    <span className="fila-marcador__posicion">{posicion === 1 ? '👑' : `#${posicion}`}</span>
    <Avatar apodo={jugador.apodo} color={jugador.color} avatar={jugador.avatar} />
    <span className="fila-marcador__apodo">
      {jugador.apodo}
      {detalleVueltas && <small>{detalleVueltas}</small>}
    </span>
    {ganado !== undefined && <span className="fila-marcador__ganado">+{ganado}</span>}
    <span className="fila-marcador__total" data-total={total}>{total}</span>
  </li>
);
