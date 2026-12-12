// Avances automáticos: cuando todos respondieron se cierra la carta; cuando todos votaron, la votación.
import { FASES_REVELACION } from './turnosRevelacion.js';
import { todosRespondieron, cerrarRespuestas } from './respuestas.js';
import { todosVotaron, cerrarVotacion } from './votacion.js';

export const avanzarRevelacion = (partida, idsEnJuego) => {
  const { revelacion } = partida;
  if (revelacion.fase === FASES_REVELACION.respondiendo && todosRespondieron(partida, idsEnJuego)) cerrarRespuestas(partida);
  if (revelacion.fase === FASES_REVELACION.votando && todosVotaron(partida, idsEnJuego)) cerrarVotacion(partida, idsEnJuego);
};
