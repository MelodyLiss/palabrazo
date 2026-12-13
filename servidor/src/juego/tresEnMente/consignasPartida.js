// Obtiene las consignas de la partida desde el banco o desde las propuestas.
// Cada consigna es { texto, categoria }: categoria = { nombre, color } del mazo, o null si la
// escribió un jugador.
import { sortearConsignas } from '../../servicios/servicioTarjetas.js';
import { mezclar } from '../../utilidades/mezclar.js';
import { ErrorJuego } from '../ErrorJuego.js';

// Si faltan consignas, repite las que hay en orden aleatorio hasta completar.
const repetirHasta = (consignas, cantidad) => {
  const resultado = [];
  while (resultado.length < cantidad) resultado.push(...mezclar(consignas));
  return resultado.slice(0, cantidad);
};

const consignaDeTarjeta = ({ texto, mazo }) => ({ texto, categoria: mazo ? { nombre: mazo.nombre, color: mazo.color } : null });
const consignasDe = (tarjetas) => tarjetas.map(consignaDeTarjeta);
const consignaDeJugador = (texto) => ({ texto, categoria: null });

export const consignasDelBanco = async (mazoIds, cantidad) => {
  const consignas = consignasDe(await sortearConsignas(mazoIds, cantidad));
  if (consignas.length === 0) throw new ErrorJuego('Los mazos elegidos no tienen consignas activas');
  return repetirHasta(consignas, cantidad);
};

// Usa las propuestas de los jugadores; si no alcanzan, completa con el banco completo.
export const consignasDePropuestas = async (propuestas, cantidad) => {
  const elegidas = mezclar(propuestas).slice(0, cantidad).map(consignaDeJugador);
  if (elegidas.length === cantidad) return elegidas;
  const extra = consignasDe(await sortearConsignas(null, cantidad - elegidas.length));
  const completas = [...elegidas, ...extra];
  if (completas.length === 0) throw new ErrorJuego('No hay consignas: escriban al menos una');
  return repetirHasta(completas, cantidad);
};
