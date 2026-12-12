// Anota cómo terminó una respuesta: marca círculo (y estrella si es la misma casilla) y la
// guarda como resultado de la carta actual.
import { randomUUID } from 'node:crypto';

// Círculo para ambas respuestas; estrella si además están en la misma casilla.
const marcarCoincidencia = (partida, { presentadorId, casillaPresentador, jugadorId, casilla }) => {
  const estrella = casilla === casillaPresentador;
  for (const [id, casillaMarcada] of [[jugadorId, casilla], [presentadorId, casillaPresentador]]) {
    const celda = partida.tableros[id][casillaMarcada];
    celda.circulo = true;
    celda.estrella = celda.estrella || estrella;
  }
  return estrella;
};

export const anotarResultado = (partida, respuesta, aceptado, detalles = {}) => {
  const estrella = aceptado ? marcarCoincidencia(partida, respuesta) : false;
  const resultado = {
    id: randomUUID(),
    jugadorId: respuesta.jugadorId,
    presentadorId: respuesta.presentadorId,
    casilla: respuesta.casilla,
    texto: partida.tableros[respuesta.jugadorId][respuesta.casilla].texto,
    textoPresentador: partida.tableros[respuesta.presentadorId][respuesta.casillaPresentador].texto,
    aceptado,
    estrella,
    automatica: false,
    porDesempate: false,
    ...detalles,
  };
  partida.revelacion.resultados.push(resultado);
  partida.revelacion.ultimoResultado = resultado;
};
