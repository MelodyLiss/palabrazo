// Estructura inicial de una partida y del tablero.
import { CASILLAS } from './constantesJuego.js';

export const crearTableroVacio = () => Array(CASILLAS).fill(null);

export const crearPartida = (totalVueltas, valoresPuntaje) => ({
  vuelta: 0,
  totalVueltas,
  ronda: 0,
  etapa: null,
  colaConsignas: [], // modo banco: todas las consignas de la partida
  consignasVuelta: [], // las 3 consignas de la vuelta actual: { texto, categoria }
  consignaActual: null,
  tableros: {}, // jugadorId -> [9] de { texto, ronda } | null (bloqueadas)
  borradores: {}, // jugadorId -> { casilla: texto } de la ronda en curso
  listos: new Set(),
  propuestas: {}, // jugadorId -> texto (modo jugadores)
  finRonda: null, // marca de tiempo en ms (modo con tiempo)
  revelacion: null, // estado de la revelación de la vuelta actual
  valoresPuntaje, // { circulo, estrella, tresEnRaya } fijos para toda la partida
  puntajesVuelta: {}, // jugadorId -> { circulos, estrellas, lineas, total } de la última vuelta
  marcador: {}, // jugadorId -> puntos acumulados
  historial: [], // vueltas terminadas: { vuelta, consignas, tableros, puntajes }
});

// Guarda una copia de la vuelta terminada (tableros con sus círculos y estrellas).
export const archivarVuelta = (partida) => {
  partida.historial.push({
    vuelta: partida.vuelta,
    consignas: [...partida.consignasVuelta],
    tableros: structuredClone(partida.tableros),
    puntajes: structuredClone(partida.puntajesVuelta),
  });
};
