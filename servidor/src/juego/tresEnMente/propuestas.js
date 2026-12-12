// Modo "las escriben los jugadores": cada uno propone una consigna antes de la vuelta.
import { ErrorJuego } from '../ErrorJuego.js';
import { ETAPAS, LARGO_MAXIMO_CONSIGNA, RONDAS_POR_VUELTA } from './constantesJuego.js';
import { consignasDePropuestas } from './consignasPartida.js';
import { iniciarRonda } from './rondas.js';

export const proponerConsigna = (partida, jugadorId, textoCrudo = '') => {
  if (partida.etapa !== ETAPAS.proponiendo) throw new ErrorJuego('Ya no se aceptan consignas');
  const texto = String(textoCrudo).replace(/\s+/g, ' ').trim().slice(0, LARGO_MAXIMO_CONSIGNA);
  if (!texto) throw new ErrorJuego('Escribe una consigna');
  partida.propuestas[jugadorId] = texto;
};

export const todosPropusieron = (partida, jugadoresConectadosIds) =>
  jugadoresConectadosIds.every((id) => id in partida.propuestas);

// Sortea 3 de las propuestas (completa con el banco si faltan) y arranca la ronda 1.
export const cerrarPropuestas = async (partida, configuracion) => {
  if (partida.etapa !== ETAPAS.proponiendo) throw new ErrorJuego('No hay propuestas abiertas');
  partida.etapa = null; // evita cierres dobles mientras se consulta el banco
  try {
    partida.consignasVuelta = await consignasDePropuestas(Object.values(partida.propuestas), RONDAS_POR_VUELTA);
  } catch (error) {
    partida.etapa = ETAPAS.proponiendo;
    throw error;
  }
  iniciarRonda(partida, 1, configuracion);
};
