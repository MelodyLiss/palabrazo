// Eventos que el jugador envía durante la partida.
import { emitir } from './conexionSocket.js';

export const proponerConsigna = (texto) => emitir('juego:proponer', { texto });
export const cerrarPropuestas = () => emitir('juego:cerrarPropuestas');
export const escribirRespuesta = (casilla, texto, marcaRonda) => emitir('juego:escribir', { casilla, texto, marcaRonda });
export const marcarListo = (listo) => emitir('juego:listo', { listo });
export const cerrarRonda = () => emitir('juego:cerrarRonda');
export const siguienteVuelta = () => emitir('juego:siguienteVuelta');

// Revelación
export const lanzarRespuesta = (casillaPropia, casillaPresentador) => emitir('juego:lanzar', { casillaPropia, casillaPresentador });
export const votarCoincidencia = (acepta) => emitir('juego:votar', { acepta });
export const desempatar = (acepta) => emitir('juego:desempatar', { acepta });
export const cancelarLanzamiento = () => emitir('juego:cancelarLanzamiento');
export const cerrarVotacion = () => emitir('juego:cerrarVotacion');
export const siguientePresentador = () => emitir('juego:siguientePresentador');
