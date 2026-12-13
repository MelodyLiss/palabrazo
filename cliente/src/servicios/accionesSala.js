// Eventos que el jugador envía en la sala de espera (fuera de los de entrar y salir).
import { emitir } from './conexionSocket.js';

export const elegirAvatar = (avatar) => emitir('sala:elegirAvatar', { avatar });
