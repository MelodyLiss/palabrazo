// Obtiene las consignas de la partida desde el banco o desde las propuestas.
import { sortearConsignas } from '../../servicios/servicioTarjetas.js';
import { mezclar } from '../../utilidades/mezclar.js';
import { ErrorJuego } from '../ErrorJuego.js';

// Si faltan consignas, repite las que hay en orden aleatorio hasta completar.
const repetirHasta = (textos, cantidad) => {
  const resultado = [];
  while (resultado.length < cantidad) resultado.push(...mezclar(textos));
  return resultado.slice(0, cantidad);
};

const textosDe = (tarjetas) => tarjetas.map((tarjeta) => tarjeta.texto);

export const consignasDelBanco = async (mazoIds, cantidad) => {
  const textos = textosDe(await sortearConsignas(mazoIds, cantidad));
  if (textos.length === 0) throw new ErrorJuego('Los mazos elegidos no tienen consignas activas');
  return repetirHasta(textos, cantidad);
};

// Usa las propuestas de los jugadores; si no alcanzan, completa con el banco completo.
export const consignasDePropuestas = async (propuestas, cantidad) => {
  const elegidas = mezclar(propuestas).slice(0, cantidad);
  if (elegidas.length === cantidad) return elegidas;
  const extra = textosDe(await sortearConsignas(null, cantidad - elegidas.length));
  const completas = [...elegidas, ...extra];
  if (completas.length === 0) throw new ErrorJuego('No hay consignas: escriban al menos una');
  return repetirHasta(completas, cantidad);
};
