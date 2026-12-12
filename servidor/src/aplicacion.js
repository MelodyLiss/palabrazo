// Crea la aplicación Express con middlewares y rutas.
import express from 'express';
import cors from 'cors';
import { validarOrigen } from './configuracion/origenPermitido.js';
import { rutasSalud } from './rutas/rutasSalud.js';
import { rutasMazos } from './rutas/rutasMazos.js';
import { rutasAdmin } from './rutas/rutasAdmin.js';
import { manejarErrores } from './middlewares/manejarErrores.js';

export const crearAplicacion = () => {
  const aplicacion = express();
  aplicacion.use(cors({ origin: validarOrigen }));
  aplicacion.use(express.json());
  aplicacion.use('/api/salud', rutasSalud);
  aplicacion.use('/api/mazos', rutasMazos);
  aplicacion.use('/api/admin', rutasAdmin);
  aplicacion.use(manejarErrores);
  return aplicacion;
};
