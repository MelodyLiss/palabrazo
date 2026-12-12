// Envía a cada jugador conectado su propia versión del estado de la sala.
import { vistaSala } from '../juego/salas/vistaSala.js';

export const difundirSala = (io, sala) => {
  for (const jugador of sala.jugadores) {
    if (jugador.conectado) io.to(jugador.socketId).emit('sala:estado', vistaSala(sala, jugador.id));
  }
};
