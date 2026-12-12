// Al terminar la revelación: calcula el puntaje de cada tablero y lo suma al marcador.
import { puntajeTablero } from './calcularPuntaje.js';

export const anotarPuntajes = (partida) => {
  partida.puntajesVuelta = {};
  for (const [jugadorId, tablero] of Object.entries(partida.tableros)) {
    const detalle = puntajeTablero(tablero, partida.valoresPuntaje);
    partida.puntajesVuelta[jugadorId] = detalle;
    partida.marcador[jugadorId] = (partida.marcador[jugadorId] ?? 0) + detalle.total;
  }
};
