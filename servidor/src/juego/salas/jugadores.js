// Operaciones sobre los jugadores de una sala.
import { randomUUID } from 'node:crypto';
import { COLORES_JUGADOR, LARGO_MAXIMO_APODO, MAXIMO_JUGADORES } from './constantesSala.js';
import { ErrorJuego } from '../ErrorJuego.js';

export const limpiarApodo = (apodo = '') => String(apodo).trim().replace(/\s+/g, ' ').slice(0, LARGO_MAXIMO_APODO);

const apodoOcupado = (sala, apodo) =>
  sala.jugadores.some((jugador) => jugador.apodo.toLowerCase() === apodo.toLowerCase());

const colorLibre = (sala) =>
  COLORES_JUGADOR.find((color) => !sala.jugadores.some((jugador) => jugador.color === color));

export const validarNuevoJugador = (sala, apodo) => {
  if (!apodo) throw new ErrorJuego('Escribe un apodo');
  if (sala.fase !== 'espera') throw new ErrorJuego('La partida ya comenzó');
  if (sala.jugadores.length >= MAXIMO_JUGADORES) throw new ErrorJuego('La sala está llena');
  if (apodoOcupado(sala, apodo)) throw new ErrorJuego('Ese apodo ya está en uso en la sala');
};

export const crearJugador = (sala, apodo, socketId) => ({
  id: randomUUID(),
  token: randomUUID(), // secreto para reconectar; nunca se envía a otros jugadores
  apodo,
  color: colorLibre(sala),
  avatar: null, // se elige en la sala de espera (ver avatares.js)
  socketId,
  conectado: true,
});

export const buscarPorToken = (sala, token) => sala.jugadores.find((jugador) => jugador.token === token);
export const buscarPorSocket = (sala, socketId) => sala.jugadores.find((jugador) => jugador.socketId === socketId);
export const hayConectados = (sala) => sala.jugadores.some((jugador) => jugador.conectado);

export const quitarJugador = (sala, jugadorId) => {
  sala.jugadores = sala.jugadores.filter((jugador) => jugador.id !== jugadorId);
};

// Si el anfitrión se va, pasa el mando al primer jugador conectado (o al primero que quede).
export const reasignarAnfitrion = (sala) => {
  if (sala.jugadores.some((jugador) => jugador.id === sala.anfitrionId)) return;
  const siguiente = sala.jugadores.find((jugador) => jugador.conectado) ?? sala.jugadores[0];
  sala.anfitrionId = siguiente?.id ?? null;
};
