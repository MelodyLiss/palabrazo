// Catálogo de sonidos: toma solos los archivos de recursos/sonidos al compilar.
// El nombre del archivo (sin extensión) es el momento en que suena: "estrella.mp3" → estrella.
import { idDeArchivo } from '../utilidades/idDeArchivo.js';

const archivos = import.meta.glob('../recursos/sonidos/*.{mp3,ogg,wav,m4a}', { eager: true, import: 'default' });

export const ARCHIVOS_SONIDO = Object.fromEntries(
  Object.entries(archivos).map(([ruta, url]) => [idDeArchivo(ruta), url]),
);
