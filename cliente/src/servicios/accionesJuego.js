// Eventos que el jugador envía durante la partida.
import { emitir } from './conexionSocket.js';

export const proponerConsigna = (texto) => emitir('juego:proponer', { texto });
export const cerrarPropuestas = () => emitir('juego:cerrarPropuestas');
export const escribirRespuesta = (casilla, texto, marcaRonda) => emitir('juego:escribir', { casilla, texto, marcaRonda });
export const marcarListo = (listo) => emitir('juego:listo', { listo });
export const cerrarRonda = () => emitir('juego:cerrarRonda');
export const siguienteVuelta = () => emitir('juego:siguienteVuelta');

// Revelación
export const voltearCarta = () => emitir('juego:voltearCarta');
export const responderCarta = (casilla) => emitir('juego:responderCarta', { casilla });
export const cerrarRespuestas = () => emitir('juego:cerrarRespuestas');
export const votarCoincidencia = (acepta) => emitir('juego:votar', { acepta });
export const desempatar = (acepta) => emitir('juego:desempatar', { acepta });
export const cerrarVotacion = () => emitir('juego:cerrarVotacion');
export const siguientePresentador = () => emitir('juego:siguientePresentador');
