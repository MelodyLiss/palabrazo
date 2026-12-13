// Versión de la partida que ve cada jugador: su tablero completo, de los demás solo el progreso.
import { crearTableroVacio } from './estadoPartida.js';
import { contarRespuestas } from './escritura.js';
import { ETAPAS } from './constantesJuego.js';
import { vistaRevelacion } from './revelacion/vistaRevelacion.js';
import { vistaResultados } from './puntaje/vistaResultados.js';

const restanteMs = (finRonda) => (finRonda ? Math.max(0, finRonda - Date.now()) : null);

const progresoDe = (partida) =>
  Object.fromEntries(Object.keys(partida.tableros).map((id) => [id, contarRespuestas(partida, id)]));

export const vistaPartida = (partida, jugadorId) => ({
  vuelta: partida.vuelta,
  totalVueltas: partida.totalVueltas,
  ronda: partida.ronda,
  etapa: partida.etapa,
  consigna: partida.consignaActual?.texto ?? null,
  categoria: partida.consignaActual?.categoria ?? null,
  restanteMs: restanteMs(partida.finRonda),
  listos: [...partida.listos],
  progreso: progresoDe(partida),
  propusieron: Object.keys(partida.propuestas),
  miPropuesta: partida.propuestas[jugadorId] ?? '',
  miTablero: partida.tableros[jugadorId] ?? crearTableroVacio(),
  misBorradores: partida.borradores[jugadorId] ?? {},
  revelacion: partida.etapa === ETAPAS.revelacion ? vistaRevelacion(partida, jugadorId) : null,
  valoresPuntaje: partida.valoresPuntaje,
  resultados: vistaResultados(partida),
});
