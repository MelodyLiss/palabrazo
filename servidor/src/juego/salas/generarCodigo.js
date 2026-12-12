// Genera un código de sala corto y fácil de dictar (sin O/0 ni I/1).
import { randomInt } from 'node:crypto';
import { LARGO_CODIGO } from './constantesSala.js';

const CARACTERES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const codigoAleatorio = () =>
  Array.from({ length: LARGO_CODIGO }, () => CARACTERES[randomInt(CARACTERES.length)]).join('');

export const generarCodigoUnico = (existe) => {
  let codigo = codigoAleatorio();
  while (existe(codigo)) codigo = codigoAleatorio();
  return codigo;
};
