// Envuelve un manejador de evento: responde por "ack" con { ok, ... } o { ok: false, error }.
import { ErrorJuego } from '../juego/ErrorJuego.js';

const mensajeDeError = (error) => {
  if (error instanceof ErrorJuego) return error.message;
  console.error('💥 Error en socket:', error);
  return 'Ocurrió un error inesperado';
};

export const manejarEvento = (manejador) => async (datos, ack) => {
  const responder = typeof ack === 'function' ? ack : typeof datos === 'function' ? datos : () => {};
  try {
    const resultado = await manejador(typeof datos === 'function' ? {} : datos ?? {});
    responder({ ok: true, ...resultado });
  } catch (error) {
    responder({ ok: false, error: mensajeDeError(error) });
  }
};
