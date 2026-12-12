// Votación de las respuestas parecidas, una por una. Votan todos (también los involucrados);
// mayoría simple. Empate: decide un jugador al azar entre los no involucrados.
import { randomInt, randomUUID } from 'node:crypto';
import { ErrorJuego } from '../../ErrorJuego.js';
import { exigirRevelacion, FASES_REVELACION } from './turnosRevelacion.js';
import { anotarResultado } from './resultados.js';

// Toma la siguiente respuesta parecida; si no quedan, la carta queda resuelta.
export const iniciarSiguienteVotacion = (partida) => {
  const revelacion = partida.revelacion;
  const siguiente = revelacion.pendientes.shift();
  revelacion.lanzamiento = siguiente ? { id: randomUUID(), ...siguiente, votos: {}, desempateId: null } : null;
  revelacion.fase = siguiente ? FASES_REVELACION.votando : FASES_REVELACION.esperando;
};

const exigirLanzamiento = (partida) => {
  const { lanzamiento } = exigirRevelacion(partida);
  if (!lanzamiento) throw new ErrorJuego('No hay ninguna votación');
  return lanzamiento;
};

const contarVotos = (votos) => {
  const valores = Object.values(votos);
  const si = valores.filter(Boolean).length;
  return { si, no: valores.length - si };
};

const resolver = (partida, aceptado, porDesempate = false) => {
  const { votos, ...respuesta } = partida.revelacion.lanzamiento;
  anotarResultado(partida, respuesta, aceptado, { porDesempate, ...contarVotos(votos) });
  iniciarSiguienteVotacion(partida);
};

export const votar = (partida, jugadorId, acepta) => {
  const lanzamiento = exigirLanzamiento(partida);
  if (lanzamiento.desempateId) throw new ErrorJuego('Hubo empate: ahora decide el desempate');
  lanzamiento.votos[jugadorId] = Boolean(acepta);
};

export const todosVotaron = (partida, idsEnJuego) => {
  const { lanzamiento } = partida.revelacion;
  return Boolean(lanzamiento && !lanzamiento.desempateId && idsEnJuego.every((id) => id in lanzamiento.votos));
};

// Cierra la votación con los votos que haya; si hay empate, elige quién desempata.
export const cerrarVotacion = (partida, idsEnJuego) => {
  const lanzamiento = exigirLanzamiento(partida);
  const { si, no } = contarVotos(lanzamiento.votos);
  if (si !== no) return resolver(partida, si > no);
  const candidatos = idsEnJuego.filter((id) => id !== lanzamiento.jugadorId && id !== lanzamiento.presentadorId);
  if (candidatos.length === 0) return resolver(partida, false);
  lanzamiento.desempateId = candidatos[randomInt(candidatos.length)];
};

export const desempatar = (partida, jugadorId, acepta) => {
  const lanzamiento = exigirLanzamiento(partida);
  if (lanzamiento.desempateId !== jugadorId) throw new ErrorJuego('No te toca desempatar');
  resolver(partida, Boolean(acepta), true);
};
