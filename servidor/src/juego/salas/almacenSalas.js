// Guarda las salas activas en memoria.
const salas = new Map();

export const existeSala = (codigo) => salas.has(codigo);
export const obtenerSala = (codigo = '') => salas.get(codigo.toUpperCase());
export const guardarSala = (sala) => salas.set(sala.codigo, sala);
export const borrarSala = (codigo) => salas.delete(codigo);
