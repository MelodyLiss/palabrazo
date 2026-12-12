// Mazos públicos (activos) para configurar la partida.
import { pedir } from './clienteApi.js';

export const listarMazosPublicos = () => pedir('/mazos');
