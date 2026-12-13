// Organismo: tablero de un jugador al final de la vuelta, con 3 en raya resaltado y su puntaje.
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import { DesglosePuntaje } from '../../moleculas/DesglosePuntaje/DesglosePuntaje.jsx';
import { TableroTresEnMente } from '../TableroTresEnMente/TableroTresEnMente.jsx';
import './TableroResultado.css';

export const TableroResultado = ({ jugador, tablero, detalle, valores, esMio }) => (
  <article className={`tablero-resultado ${esMio ? 'tablero-resultado--mio' : ''}`}>
    <header className="tablero-resultado__jugador">
      <Avatar apodo={jugador.apodo} color={jugador.color} avatar={jugador.avatar} />
      <span>{esMio ? `${jugador.apodo} (tú)` : jugador.apodo}</span>
    </header>
    <TableroTresEnMente tablero={tablero} bloqueado chico ronda={4} enRaya={detalle.lineas.flat()} />
    <DesglosePuntaje detalle={detalle} valores={valores} />
  </article>
);
