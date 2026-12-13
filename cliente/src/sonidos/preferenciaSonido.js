// Silenciar o no: se guarda en este navegador y avisa a quien esté escuchando (el botón 🔊).
const CLAVE = 'palabrazo-silencio';
const oyentes = new Set();

export const estaSilenciado = () => localStorage.getItem(CLAVE) === 'si';

export const cambiarSilencio = (silenciado) => {
  localStorage.setItem(CLAVE, silenciado ? 'si' : 'no');
  oyentes.forEach((oyente) => oyente(silenciado));
};

export const escucharSilencio = (oyente) => {
  oyentes.add(oyente);
  return () => oyentes.delete(oyente);
};
