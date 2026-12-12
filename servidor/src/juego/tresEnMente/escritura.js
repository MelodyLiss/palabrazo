// Escritura de respuestas en la ronda en curso y estado "listo".
import { ErrorJuego } from '../ErrorJuego.js';
import { CASILLAS, ETAPAS, LARGO_MAXIMO_RESPUESTA, RESPUESTAS_POR_RONDA } from './constantesJuego.js';

export const marcaDeRonda = (partida) => `${partida.vuelta}-${partida.ronda}`;

// marcaRonda (opcional) evita que un envío atrasado caiga en la ronda siguiente.
const exigirEscritura = (partida, marcaRonda) => {
  if (partida.etapa !== ETAPAS.escribiendo) throw new ErrorJuego('La ronda está cerrada');
  if (marcaRonda && marcaRonda !== marcaDeRonda(partida)) throw new ErrorJuego('La ronda ya terminó');
};

const validarCasilla = (partida, jugadorId, casilla) => {
  if (!Number.isInteger(casilla) || casilla < 0 || casilla >= CASILLAS) throw new ErrorJuego('Casilla inválida');
  if (partida.tableros[jugadorId]?.[casilla]) throw new ErrorJuego('Esa casilla ya está bloqueada');
};

export const contarRespuestas = (partida, jugadorId) => Object.keys(partida.borradores[jugadorId] ?? {}).length;

const limpiarTexto = (texto = '') => String(texto).replace(/\s+/g, ' ').trimStart().slice(0, LARGO_MAXIMO_RESPUESTA);

export const escribirRespuesta = (partida, jugadorId, casilla, textoCrudo, marcaRonda) => {
  exigirEscritura(partida, marcaRonda);
  validarCasilla(partida, jugadorId, casilla);
  const borrador = (partida.borradores[jugadorId] ??= {});
  const texto = limpiarTexto(textoCrudo);
  if (!texto.trim()) {
    delete borrador[casilla];
    partida.listos.delete(jugadorId); // si borra una respuesta deja de estar listo
    return;
  }
  const esNueva = !(casilla in borrador);
  if (esNueva && contarRespuestas(partida, jugadorId) >= RESPUESTAS_POR_RONDA) {
    throw new ErrorJuego(`Solo puedes usar ${RESPUESTAS_POR_RONDA} casillas por ronda`);
  }
  borrador[casilla] = texto;
};

export const marcarListo = (partida, jugadorId, listo) => {
  exigirEscritura(partida);
  if (!listo) return partida.listos.delete(jugadorId);
  if (contarRespuestas(partida, jugadorId) < RESPUESTAS_POR_RONDA) {
    throw new ErrorJuego(`Completa tus ${RESPUESTAS_POR_RONDA} respuestas antes de marcar listo`);
  }
  partida.listos.add(jugadorId);
};

export const todosListos = (partida, jugadoresConectadosIds) =>
  jugadoresConectadosIds.length > 0 && jugadoresConectadosIds.every((id) => partida.listos.has(id));
