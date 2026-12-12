// ¿Son la misma palabra? Sin importar mayúsculas, tildes, signos ni espacios (la ñ se respeta).
const quitarTildes = (texto) =>
  texto.normalize('NFD').replace(/ñ/g, 'ñ').replace(/[̀-ͯ]/g, '');

export const normalizarTexto = (texto = '') =>
  quitarTildes(texto.toLowerCase()).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export const sonIdenticas = (textoA, textoB) => {
  const normalizado = normalizarTexto(textoA);
  return normalizado !== '' && normalizado === normalizarTexto(textoB);
};
