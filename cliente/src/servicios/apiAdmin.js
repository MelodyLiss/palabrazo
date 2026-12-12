// Llamadas a la API del panel de administración.
import { pedir } from './clienteApi.js';

export const iniciarSesionAdmin = (usuario, clave) =>
  pedir('/admin/sesion', { metodo: 'POST', cuerpo: { usuario, clave } });

export const listarMazos = (token) => pedir('/admin/mazos', { token });
export const crearMazo = (token, datos) => pedir('/admin/mazos', { metodo: 'POST', cuerpo: datos, token });
export const actualizarMazo = (token, id, datos) => pedir(`/admin/mazos/${id}`, { metodo: 'PUT', cuerpo: datos, token });
export const eliminarMazo = (token, id) => pedir(`/admin/mazos/${id}`, { metodo: 'DELETE', token });

export const listarTarjetas = (token, mazoId) => pedir(`/admin/mazos/${mazoId}/tarjetas`, { token });
export const crearTarjeta = (token, datos) => pedir('/admin/tarjetas', { metodo: 'POST', cuerpo: datos, token });
export const actualizarTarjeta = (token, id, datos) =>
  pedir(`/admin/tarjetas/${id}`, { metodo: 'PUT', cuerpo: datos, token });
export const eliminarTarjeta = (token, id) => pedir(`/admin/tarjetas/${id}`, { metodo: 'DELETE', token });

export const obtenerPuntajes = (token) => pedir('/admin/puntajes', { token });
export const guardarPuntajes = (token, puntajes) => pedir('/admin/puntajes', { metodo: 'PUT', cuerpo: puntajes, token });
