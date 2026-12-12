// Conexión única de Socket.IO y envío de eventos con respuesta como promesa.
import { io } from 'socket.io-client';
import { URL_SERVIDOR } from '../configuracion/urlServidor.js';

// Sin URL (desarrollo) se conecta al mismo origen, que Vite redirige al servidor.
export const socket = URL_SERVIDOR ? io(URL_SERVIDOR, { autoConnect: true }) : io({ autoConnect: true });

export const emitir = (evento, datos = {}) =>
  new Promise((resolver, rechazar) => {
    socket.emit(evento, datos, (respuesta) =>
      respuesta?.ok ? resolver(respuesta) : rechazar(new Error(respuesta?.error || 'Sin respuesta del servidor')),
    );
  });
