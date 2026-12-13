// Catálogo de avatares: toma solas todas las imágenes de recursos/avatares al compilar.
import { idDeArchivo } from '../utilidades/idDeArchivo.js';

const archivos = import.meta.glob('../recursos/avatares/*.{png,jpg,jpeg,webp,svg,gif}', { eager: true, import: 'default' });

export const AVATARES = Object.entries(archivos)
  .map(([ruta, url]) => ({ id: idDeArchivo(ruta), url }))
  .filter(({ id }) => id)
  .sort((a, b) => a.id.localeCompare(b.id, 'es', { numeric: true }));

export const hayAvatares = AVATARES.length > 0;

export const buscarAvatar = (id) => AVATARES.find((avatar) => avatar.id === id);

// Avatares que nadie más de la sala tiene.
export const avataresLibres = (jugadores, miId) =>
  AVATARES.filter(({ id }) => !jugadores.some((jugador) => jugador.id !== miId && jugador.avatar === id));
