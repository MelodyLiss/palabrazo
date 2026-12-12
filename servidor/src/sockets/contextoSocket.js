// Vincula un socket con su sala y recupera la sala y el jugador del socket.
import { ErrorJuego } from '../juego/ErrorJuego.js';
import { obtenerSala } from '../juego/salas/almacenSalas.js';
import { buscarPorSocket } from '../juego/salas/jugadores.js';

export const vincularSocket = (socket, sala) => {
  socket.data.codigo = sala.codigo;
  socket.join(sala.codigo);
};

export const desvincularSocket = (socket) => {
  socket.leave(socket.data.codigo);
  socket.data.codigo = null;
};

export const buscarContexto = (socket) => {
  const sala = obtenerSala(socket.data.codigo ?? '');
  const jugador = sala && buscarPorSocket(sala, socket.id);
  return jugador ? { sala, jugador } : null;
};

export const exigirContexto = (socket) => {
  const contexto = buscarContexto(socket);
  if (!contexto) throw new ErrorJuego('No estás en una sala');
  return contexto;
};

export const exigirPartida = (socket) => {
  const contexto = exigirContexto(socket);
  if (!contexto.sala.partida) throw new ErrorJuego('La partida no ha comenzado');
  return { ...contexto, partida: contexto.sala.partida };
};
