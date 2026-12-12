// Tokens firmados con HMAC para la sesión de administrador (sin dependencias extra).
import { createHmac, timingSafeEqual } from 'node:crypto';
import { entorno } from '../configuracion/entorno.js';

const DURACION_MS = 1000 * 60 * 60 * 12; // 12 horas

const firmar = (texto) => createHmac('sha256', entorno.admin.secreto).update(texto).digest('base64url');

const sonIguales = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const generarToken = (usuario) => {
  const carga = Buffer.from(JSON.stringify({ usuario, vence: Date.now() + DURACION_MS })).toString('base64url');
  return `${carga}.${firmar(carga)}`;
};

export const verificarToken = (token = '') => {
  const [carga, firma] = token.split('.');
  if (!carga || !firma || !sonIguales(firma, firmar(carga))) return null;
  const datos = JSON.parse(Buffer.from(carga, 'base64url').toString());
  return datos.vence > Date.now() ? datos : null;
};

export const credencialesValidas = (usuario = '', clave = '') => {
  const { usuario: usuarioAdmin, clave: claveAdmin } = entorno.admin;
  if (!claveAdmin) return false; // sin clave configurada no se permite entrar
  return sonIguales(usuario, usuarioAdmin) && sonIguales(clave, claveAdmin);
};
