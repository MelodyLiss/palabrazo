// Eventos de "Tres en Mente": proponer, escribir, listo, cerrar ronda y siguiente vuelta.
import { exigirAnfitrion } from '../juego/salas/accionesSala.js';
import { escribirRespuesta, marcarListo } from '../juego/tresEnMente/escritura.js';
import { proponerConsigna, cerrarPropuestas } from '../juego/tresEnMente/propuestas.js';
import { pasarSiguienteVuelta } from '../juego/tresEnMente/accionesPartida.js';
import { ETAPAS } from '../juego/tresEnMente/constantesJuego.js';
import { ErrorJuego } from '../juego/ErrorJuego.js';
import { manejarEvento } from './manejarEvento.js';
import { exigirPartida } from './contextoSocket.js';
import { difundirSala } from './difundirSala.js';
import { avanzarSiCorresponde, cerrarRondaYAvisar, programarTemporizador } from './flujoJuego.js';

export const registrarEventosJuego = (io, socket) => {
  socket.on('juego:proponer', manejarEvento(async ({ texto }) => {
    const { sala, partida, jugador } = exigirPartida(socket);
    proponerConsigna(partida, jugador.id, texto);
    await avanzarSiCorresponde(io, sala);
  }));

  socket.on('juego:cerrarPropuestas', manejarEvento(async () => {
    const { sala, partida, jugador } = exigirPartida(socket);
    exigirAnfitrion(sala, jugador);
    await cerrarPropuestas(partida, sala.configuracion);
    programarTemporizador(io, sala);
    difundirSala(io, sala);
  }));

  socket.on('juego:escribir', manejarEvento(({ casilla, texto, marcaRonda }) => {
    const { sala, partida, jugador } = exigirPartida(socket);
    escribirRespuesta(partida, jugador.id, casilla, texto, marcaRonda);
    difundirSala(io, sala);
  }));

  socket.on('juego:listo', manejarEvento(async ({ listo }) => {
    const { sala, partida, jugador } = exigirPartida(socket);
    marcarListo(partida, jugador.id, Boolean(listo));
    await avanzarSiCorresponde(io, sala);
  }));

  socket.on('juego:cerrarRonda', manejarEvento(() => {
    const { sala, partida, jugador } = exigirPartida(socket);
    exigirAnfitrion(sala, jugador);
    if (partida.etapa !== ETAPAS.escribiendo) throw new ErrorJuego('No hay una ronda abierta');
    cerrarRondaYAvisar(io, sala);
  }));

  socket.on('juego:siguienteVuelta', manejarEvento(() => {
    const { sala, jugador } = exigirPartida(socket);
    exigirAnfitrion(sala, jugador);
    pasarSiguienteVuelta(sala);
    programarTemporizador(io, sala);
    difundirSala(io, sala);
  }));
};
