// Un único AudioContext para toda la app. Se crea al primer sonido (después de un toque del
// usuario, porque los navegadores bloquean el audio antes de eso).
let contexto = null;

export const obtenerContextoAudio = () => {
  const Clase = window.AudioContext ?? window.webkitAudioContext;
  if (!Clase) return null;
  contexto ??= new Clase();
  if (contexto.state === 'suspended') contexto.resume();
  return contexto;
};
