// Rutas públicas del banco: lista de mazos activos para elegir al crear partida.
import { Router } from 'express';
import { envolverAsync } from '../utilidades/envolverAsync.js';
import { listarMazos } from '../servicios/servicioMazos.js';

export const rutasMazos = Router();

rutasMazos.get('/', envolverAsync(() => listarMazos({ soloActivos: true })));
