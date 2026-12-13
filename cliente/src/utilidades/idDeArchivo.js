// Convierte la ruta de un archivo en un identificador simple: "Gato Ninja.png" → "gato-ninja".
export const idDeArchivo = (ruta) =>
  ruta
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
