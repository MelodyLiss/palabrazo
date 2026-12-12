// Función base para hablar con la API del servidor.
import { URL_SERVIDOR } from '../configuracion/urlServidor.js';

const armarCabeceras = (token) => ({
  'Content-Type': 'application/json',
  ...(token && { Authorization: `Bearer ${token}` }),
});

export const pedir = async (ruta, { metodo = 'GET', cuerpo, token } = {}) => {
  const respuesta = await fetch(`${URL_SERVIDOR}/api${ruta}`, {
    method: metodo,
    headers: armarCabeceras(token),
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw Object.assign(new Error(datos.error || 'Error de conexión'), { estado: respuesta.status });
  return datos;
};
