// Bloquea la ruta si no viene un token de administrador válido.
import { verificarToken } from '../servicios/servicioToken.js';

const leerToken = (peticion) => (peticion.headers.authorization || '').replace('Bearer ', '');

export const requiereAdmin = (peticion, respuesta, siguiente) => {
  const sesion = verificarToken(leerToken(peticion));
  if (!sesion) return respuesta.status(401).json({ error: 'Sesión de administrador inválida' });
  peticion.admin = sesion;
  siguiente();
};
