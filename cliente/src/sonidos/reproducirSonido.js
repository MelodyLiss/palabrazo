// Reproduce el sonido de un momento del juego: el archivo si existe, si no el efecto generado.
import { ARCHIVOS_SONIDO } from '../datos/catalogoSonidos.js';
import { EFECTOS_SINTETIZADOS } from './efectosSintetizados.js';
import { obtenerContextoAudio } from './contextoAudio.js';
import { estaSilenciado } from './preferenciaSonido.js';

const VOLUMEN_ARCHIVOS = 0.7;
const audios = {};

const reproducirArchivo = (nombre) => {
  audios[nombre] ??= new Audio(ARCHIVOS_SONIDO[nombre]);
  const audio = audios[nombre].cloneNode(); // permite que suene encimado (ej. muchos clics)
  audio.volume = VOLUMEN_ARCHIVOS;
  audio.play().catch(() => {}); // si el navegador aún no deja sonar, se ignora
};

export const reproducirSonido = (nombre) => {
  if (estaSilenciado()) return;
  if (ARCHIVOS_SONIDO[nombre]) return reproducirArchivo(nombre);
  const contexto = obtenerContextoAudio();
  if (contexto) EFECTOS_SINTETIZADOS[nombre]?.(contexto);
};
