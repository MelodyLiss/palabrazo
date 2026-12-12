// Eventos de la revelación: voltear carta, responder, votar parecidas, desempatar y pasar de turno.
import { exigirAnfitrion } from '../juego/salas/accionesSala.js';
import { ErrorJuego } from '../juego/ErrorJuego.js';
import { idsEnJuego } from '../juego/tresEnMente/accionesPartida.js';
import { voltearCarta } from '../juego/tresEnMente/revelacion/volteo.js';
import { responderCarta, cerrarRespuestas } from '../juego/tresEnMente/revelacion/respuestas.js';
import { votar, desempatar, cerrarVotacion } from '../juego/tresEnMente/revelacion/votacion.js';
import { avanzarPresentador, exigirRevelacion, FASES_REVELACION } from '../juego/tresEnMente/revelacion/turnosRevelacion.js';
import { manejarEvento } from './manejarEvento.js';
import { exigirPartida } from './contextoSocket.js';
import { avanzarSiCorresponde } from './flujoJuego.js';

const casillaOVacia = (casilla) => (Number.isInteger(casilla) ? casilla : null);

export const registrarEventosRevelacion = (io, socket) => {
  // Ejecuta la acción con el contexto del socket y luego avanza/avisa a todos.
  const conPartida = (accion, soloAnfitrion = false) =>
    manejarEvento(async (datos = {}) => {
      const contexto = exigirPartida(socket);
      if (soloAnfitrion) exigirAnfitrion(contexto.sala, contexto.jugador);
      await accion(contexto, datos);
      await avanzarSiCorresponde(io, contexto.sala);
    });

  socket.on('juego:voltearCarta', conPartida(({ partida }) => voltearCarta(partida), true));

  socket.on('juego:responderCarta', conPartida(({ partida, jugador }, { casilla }) =>
    responderCarta(partida, jugador.id, casillaOVacia(casilla))));

  socket.on('juego:cerrarRespuestas', conPartida(({ partida }) => cerrarRespuestas(partida), true));

  socket.on('juego:votar', conPartida(({ partida, jugador }, { acepta }) => votar(partida, jugador.id, acepta)));

  socket.on('juego:desempatar', conPartida(({ partida, jugador }, { acepta }) => desempatar(partida, jugador.id, acepta)));

  socket.on('juego:cerrarVotacion', conPartida(({ sala, partida }) => cerrarVotacion(partida, idsEnJuego(sala)), true));

  socket.on('juego:siguientePresentador', conPartida(({ partida }) => {
    if (exigirRevelacion(partida).fase !== FASES_REVELACION.esperando) throw new ErrorJuego('Primero terminemos con la carta actual');
    avanzarPresentador(partida);
  }, true));
};
