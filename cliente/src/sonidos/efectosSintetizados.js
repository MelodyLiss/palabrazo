// Efectos de cómic generados por la app, uno por momento del juego. Se usan cuando no hay
// un archivo con ese nombre en recursos/sonidos.
import { tono, ruido, melodia } from './sintesis.js';

const DO = 523, MI = 659, SOL = 784, DO_ALTO = 1047;

export const EFECTOS_SINTETIZADOS = {
  click: (c) => tono(c, { desde: 700, hasta: 350, duracion: 0.05, volumen: 0.35 }),
  'jugador-entra': (c) => melodia(c, [[660, 0.08], [990, 0.12]]),
  comienza: (c) => melodia(c, [[DO, 0.1], [MI, 0.1], [SOL, 0.1], [DO_ALTO, 0.25]]),
  ronda: (c) => {
    ruido(c, { desde: 300, hasta: 4000, duracion: 0.35, volumen: 0.8 });
    tono(c, { tipo: 'sine', desde: 180, hasta: 60, duracion: 0.3, volumen: 1.2, retraso: 0.3 });
  },
  listo: (c) => tono(c, { tipo: 'sine', desde: 400, hasta: 1000, duracion: 0.12 }),
  tic: (c) => tono(c, { tipo: 'square', desde: 1500, duracion: 0.03, volumen: 0.4 }),
  voltear: (c) => ruido(c, { desde: 600, hasta: 5000, duracion: 0.18, volumen: 1 }),
  coincide: (c) => melodia(c, [[SOL, 0.1], [DO_ALTO, 0.22]], { tipo: 'triangle', volumen: 1.2 }),
  nope: (c) => melodia(c, [[300, 0.18], [250, 0.18], [190, 0.35]], { tipo: 'sawtooth', volumen: 0.6 }),
  estrella: (c) => {
    melodia(c, [[DO, 0.06], [MI, 0.06], [SOL, 0.06], [DO_ALTO, 0.06], [1319, 0.06], [1568, 0.4]], { tipo: 'triangle', volumen: 1.2 });
    ruido(c, { desde: 6000, hasta: 9000, duracion: 0.6, volumen: 0.3, retraso: 0.3 });
  },
  votacion: (c) => melodia(c, [[220, 0.12], [220, 0.12], [330, 0.25]], { tipo: 'square', volumen: 0.6, separacion: 0.15 }),
  ganador: (c) => melodia(c, [[DO, 0.15], [DO, 0.15], [DO, 0.15], [DO, 0.4], [415, 0.4], [466, 0.4], [DO, 0.2], [466, 0.1], [DO, 0.8]], { tipo: 'square', volumen: 0.7 }),
};
