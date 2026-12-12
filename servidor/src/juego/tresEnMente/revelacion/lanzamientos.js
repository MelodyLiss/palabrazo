// Un jugador "lanza" una de sus respuestas contra una del jugador en turno para votarla.
import { randomUUID } from 'node:crypto';
import { ErrorJuego } from '../../ErrorJuego.js';
import { exigirRevelacion, presentadorActual } from './turnosRevelacion.js';

const validarCartaPropia = (carta, ronda) => {
  if (!carta || carta.ronda !== ronda) throw new ErrorJuego('Esa respuesta no es de esta ronda');
  if (carta.circulo) throw new ErrorJuego('Esa respuesta ya coincidió');
};

export const lanzarRespuesta = (partida, lanzadorId, casillaLanzador, casillaPresentador) => {
  const revelacion = exigirRevelacion(partida);
  if (revelacion.lanzamiento) throw new ErrorJuego('Espera a que termine la votación actual');
  const presentadorId = presentadorActual(partida);
  if (lanzadorId === presentadorId) throw new ErrorJuego('Es tu turno: espera a que los demás lancen');
  validarCartaPropia(partida.tableros[lanzadorId]?.[casillaLanzador], revelacion.ronda);
  if (!revelacion.casillasVisibles.includes(casillaPresentador)) {
    throw new ErrorJuego('Elige una respuesta del jugador en turno');
  }
  revelacion.lanzamiento = {
    id: randomUUID(),
    lanzadorId,
    presentadorId,
    casillaLanzador,
    casillaPresentador,
    votos: {}, // jugadorId -> true (acepta) | false (rechaza)
    desempateId: null,
  };
};

// Puede cancelarlo quien lanzó o el anfitrión.
export const cancelarLanzamiento = (partida, jugadorId, esAnfitrion) => {
  const { lanzamiento } = exigirRevelacion(partida);
  if (!lanzamiento) throw new ErrorJuego('No hay ninguna votación');
  if (!esAnfitrion && lanzamiento.lanzadorId !== jugadorId) throw new ErrorJuego('Solo quien lanzó puede cancelarla');
  partida.revelacion.lanzamiento = null;
};
