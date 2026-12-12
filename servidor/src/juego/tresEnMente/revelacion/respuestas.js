// Tras voltear una carta, cada jugador muestra al tiro la suya si coincide, o dice "no tengo".
// Idéntica = coincide automáticamente; parecida = queda para votar.
import { ErrorJuego } from '../../ErrorJuego.js';
import { exigirRevelacion, presentadorActual, casillaActual, casillasPendientes, FASES_REVELACION } from './turnosRevelacion.js';
import { sonIdenticas } from './comparacion.js';
import { anotarResultado } from './resultados.js';
import { iniciarSiguienteVotacion } from './votacion.js';

export const cartasDisponibles = (partida, jugadorId) =>
  casillasPendientes(partida, jugadorId, partida.revelacion.ronda);

const validarRespuesta = (partida, jugadorId, casilla) => {
  const revelacion = exigirRevelacion(partida);
  if (revelacion.fase !== FASES_REVELACION.respondiendo) throw new ErrorJuego('Ahora no se puede responder');
  if (jugadorId === presentadorActual(partida)) throw new ErrorJuego('Es tu carta: espera a los demás');
  if (jugadorId in revelacion.respuestas) throw new ErrorJuego('Ya respondiste esta carta');
  if (casilla !== null && !cartasDisponibles(partida, jugadorId).includes(casilla)) {
    throw new ErrorJuego('Esa respuesta no está disponible');
  }
};

export const responderCarta = (partida, jugadorId, casilla = null) => {
  validarRespuesta(partida, jugadorId, casilla);
  const revelacion = partida.revelacion;
  revelacion.respuestas[jugadorId] = casilla;
  if (casilla === null) return;
  const presentadorId = presentadorActual(partida);
  const respuesta = { jugadorId, casilla, presentadorId, casillaPresentador: casillaActual(partida) };
  const textoPresentador = partida.tableros[presentadorId][respuesta.casillaPresentador].texto;
  if (sonIdenticas(partida.tableros[jugadorId][casilla].texto, textoPresentador)) {
    return anotarResultado(partida, respuesta, true, { automatica: true });
  }
  revelacion.pendientes.push(respuesta);
};

// Ya respondió o no le quedan cartas disponibles en esta ronda.
const terminoDeResponder = (partida, jugadorId) =>
  jugadorId in partida.revelacion.respuestas || cartasDisponibles(partida, jugadorId).length === 0;

export const quienesResponden = (partida, idsEnJuego) =>
  idsEnJuego.filter((id) => id !== presentadorActual(partida));

export const todosRespondieron = (partida, idsEnJuego) =>
  partida.revelacion.fase === FASES_REVELACION.respondiendo &&
  quienesResponden(partida, idsEnJuego).every((id) => terminoDeResponder(partida, id));

// Cierra las respuestas (todos respondieron o el anfitrión no quiere esperar) y pasa a votar.
export const cerrarRespuestas = (partida) => {
  if (exigirRevelacion(partida).fase !== FASES_REVELACION.respondiendo) throw new ErrorJuego('No hay respuestas abiertas');
  iniciarSiguienteVotacion(partida);
};
