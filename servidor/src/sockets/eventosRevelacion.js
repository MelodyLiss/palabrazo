// Eventos de la revelación: lanzar coincidencia, votar, desempatar, cancelar y pasar de turno.
import { exigirAnfitrion } from '../juego/salas/accionesSala.js';
import { ErrorJuego } from '../juego/ErrorJuego.js';
import { idsEnJuego } from '../juego/tresEnMente/accionesPartida.js';
import { lanzarRespuesta, cancelarLanzamiento } from '../juego/tresEnMente/revelacion/lanzamientos.js';
import { votar, desempatar, cerrarVotacion } from '../juego/tresEnMente/revelacion/votacion.js';
import { avanzarPresentador, exigirRevelacion } from '../juego/tresEnMente/revelacion/turnosRevelacion.js';
import { manejarEvento } from './manejarEvento.js';
import { exigirPartida } from './contextoSocket.js';
import { avanzarSiCorresponde } from './flujoJuego.js';

export const registrarEventosRevelacion = (io, socket) => {
  // Ejecuta la acción con el contexto del socket y luego avisa a todos.
  const conPartida = (accion) =>
    manejarEvento(async (datos) => {
      const contexto = exigirPartida(socket);
      await accion(contexto, datos);
      await avanzarSiCorresponde(io, contexto.sala);
    });

  socket.on('juego:lanzar', conPartida(({ partida, jugador }, { casillaPropia, casillaPresentador }) =>
    lanzarRespuesta(partida, jugador.id, casillaPropia, casillaPresentador)));

  socket.on('juego:votar', conPartida(({ partida, jugador }, { acepta }) => votar(partida, jugador.id, acepta)));

  socket.on('juego:desempatar', conPartida(({ partida, jugador }, { acepta }) => desempatar(partida, jugador.id, acepta)));

  socket.on('juego:cancelarLanzamiento', conPartida(({ sala, partida, jugador }) =>
    cancelarLanzamiento(partida, jugador.id, sala.anfitrionId === jugador.id)));

  socket.on('juego:cerrarVotacion', conPartida(({ sala, partida, jugador }) => {
    exigirAnfitrion(sala, jugador);
    cerrarVotacion(partida, idsEnJuego(sala));
  }));

  socket.on('juego:siguientePresentador', conPartida(({ sala, partida, jugador }) => {
    exigirAnfitrion(sala, jugador);
    if (exigirRevelacion(partida).lanzamiento) throw new ErrorJuego('Hay una votación en curso');
    avanzarPresentador(partida);
  }));
};
