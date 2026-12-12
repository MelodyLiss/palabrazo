// Ruta para comprobar que el servidor y la base de datos responden.
import { Router } from 'express';
import { verificarConexion } from '../configuracion/baseDatos.js';
import { entorno } from '../configuracion/entorno.js';

export const rutasSalud = Router();

rutasSalud.get('/', async (_peticion, respuesta) => {
  const baseDatos = await verificarConexion();
  respuesta.json({ servidor: true, baseDatos, dialecto: entorno.baseDatos.dialecto });
});
