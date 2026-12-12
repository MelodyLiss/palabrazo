// Corta los anuncios que sigan en pantalla para que nunca se encimen dos.
import { gsap } from 'gsap';

export const ocultarOtrosAnuncios = (propio) =>
  document.querySelectorAll('.anuncio-impacto').forEach((anuncio) => {
    if (anuncio === propio) return;
    gsap.killTweensOf(anuncio);
    gsap.set(anuncio, { display: 'none' });
  });
