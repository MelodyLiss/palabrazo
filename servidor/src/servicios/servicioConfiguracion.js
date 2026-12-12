// Lectura y escritura de configuraciones (ej.: puntajes).
import { Configuracion } from '../modelos/indiceModelos.js';
import { PUNTAJES_POR_DEFECTO } from '../semillas/datosIniciales.js';

const aNumeroPositivo = (valor) => Math.max(0, Math.round(Number(valor) || 0));

export const obtenerPuntajes = async () => {
  const fila = await Configuracion.findByPk('puntajes');
  return { ...PUNTAJES_POR_DEFECTO, ...(fila?.valor ?? {}) };
};

export const guardarPuntajes = async ({ circulo, estrella, tresEnRaya }) => {
  const valor = {
    circulo: aNumeroPositivo(circulo),
    estrella: aNumeroPositivo(estrella),
    tresEnRaya: aNumeroPositivo(tresEnRaya),
  };
  await Configuracion.upsert({ clave: 'puntajes', valor });
  return valor;
};
