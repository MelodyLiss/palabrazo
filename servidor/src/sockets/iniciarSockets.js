// Crea el servidor Socket.IO y registra los eventos de cada conexión.
import { Server } from 'socket.io';
import { validarOrigen } from '../configuracion/origenPermitido.js';
import { registrarEventosSala } from './eventosSala.js';
import { registrarEventosJuego } from './eventosJuego.js';
import { registrarEventosRevelacion } from './eventosRevelacion.js';

export const iniciarSockets = (servidorHttp) => {
  const io = new Server(servidorHttp, { cors: { origin: validarOrigen } });
  io.on('connection', (socket) => {
    registrarEventosSala(io, socket);
    registrarEventosJuego(io, socket);
    registrarEventosRevelacion(io, socket);
  });
  return io;
};
