// Rutas del panel de administración (todas protegidas salvo el inicio de sesión).
import { Router } from 'express';
import { envolverAsync } from '../utilidades/envolverAsync.js';
import { ErrorHttp } from '../utilidades/ErrorHttp.js';
import { requiereAdmin } from '../middlewares/requiereAdmin.js';
import { credencialesValidas, generarToken } from '../servicios/servicioToken.js';
import * as mazos from '../servicios/servicioMazos.js';
import * as tarjetas from '../servicios/servicioTarjetas.js';
import * as configuracion from '../servicios/servicioConfiguracion.js';

export const rutasAdmin = Router();

const iniciarSesion = ({ body }) => {
  if (!credencialesValidas(body.usuario, body.clave)) throw new ErrorHttp(401, 'Usuario o clave incorrectos');
  return { token: generarToken(body.usuario) };
};

rutasAdmin.post('/sesion', envolverAsync(iniciarSesion));
rutasAdmin.use(requiereAdmin);

// Mazos
rutasAdmin.get('/mazos', envolverAsync(() => mazos.listarMazos()));
rutasAdmin.post('/mazos', envolverAsync(({ body }) => mazos.crearMazo(body)));
rutasAdmin.put('/mazos/:id', envolverAsync(({ params, body }) => mazos.actualizarMazo(params.id, body)));
rutasAdmin.delete('/mazos/:id', envolverAsync(({ params }) => mazos.eliminarMazo(params.id)));

// Tarjetas
rutasAdmin.get('/mazos/:id/tarjetas', envolverAsync(({ params }) => tarjetas.listarTarjetasDeMazo(params.id)));
rutasAdmin.post('/tarjetas', envolverAsync(({ body }) => tarjetas.crearTarjeta(body)));
rutasAdmin.put('/tarjetas/:id', envolverAsync(({ params, body }) => tarjetas.actualizarTarjeta(params.id, body)));
rutasAdmin.delete('/tarjetas/:id', envolverAsync(({ params }) => tarjetas.eliminarTarjeta(params.id)));

// Puntajes
rutasAdmin.get('/puntajes', envolverAsync(() => configuracion.obtenerPuntajes()));
rutasAdmin.put('/puntajes', envolverAsync(({ body }) => configuracion.guardarPuntajes(body)));
