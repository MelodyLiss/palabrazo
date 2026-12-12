// Votación de una coincidencia: votan todos (también los involucrados); mayoría simple.
// Empate: decide un jugador al azar entre los no involucrados.
import { randomInt } from 'node:crypto';
import { ErrorJuego } from '../../ErrorJuego.js';
import { exigirRevelacion } from './turnosRevelacion.js';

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

const celdaDe = (partida, jugadorId, casilla) => partida.tableros[jugadorId][casilla];

// Círculo para ambas respuestas; estrella si además están en la misma casilla.
const marcarCoincidencia = (partida, lanzamiento, estrella) => {
  for (const [jugadorId, casilla] of [
    [lanzamiento.lanzadorId, lanzamiento.casillaLanzador],
    [lanzamiento.presentadorId, lanzamiento.casillaPresentador],
  ]) {
    const celda = celdaDe(partida, jugadorId, casilla);
    celda.circulo = true;
    celda.estrella = celda.estrella || estrella;
  }
};

const resolver = (partida, aceptado, porDesempate = false) => {
  const lanzamiento = partida.revelacion.lanzamiento;
  const estrella = aceptado && lanzamiento.casillaLanzador === lanzamiento.casillaPresentador;
  if (aceptado) marcarCoincidencia(partida, lanzamiento, estrella);
  partida.revelacion.ultimoResultado = {
    id: lanzamiento.id,
    aceptado,
    estrella,
    porDesempate,
    ...contarVotos(lanzamiento.votos),
    lanzadorId: lanzamiento.lanzadorId,
    presentadorId: lanzamiento.presentadorId,
    textoLanzador: celdaDe(partida, lanzamiento.lanzadorId, lanzamiento.casillaLanzador).texto,
    textoPresentador: celdaDe(partida, lanzamiento.presentadorId, lanzamiento.casillaPresentador).texto,
  };
  partida.revelacion.lanzamiento = null;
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
  const candidatos = idsEnJuego.filter((id) => id !== lanzamiento.lanzadorId && id !== lanzamiento.presentadorId);
  if (candidatos.length === 0) return resolver(partida, false);
  lanzamiento.desempateId = candidatos[randomInt(candidatos.length)];
};

export const desempatar = (partida, jugadorId, acepta) => {
  const lanzamiento = exigirLanzamiento(partida);
  if (lanzamiento.desempateId !== jugadorId) throw new ErrorJuego('No te toca desempatar');
  resolver(partida, Boolean(acepta), true);
};
