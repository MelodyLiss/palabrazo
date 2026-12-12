// Inserta los datos iniciales solo si la base está vacía.
import { Mazo, Tarjeta, Configuracion } from '../modelos/indiceModelos.js';
import { MAZOS_INICIALES, PUNTAJES_POR_DEFECTO } from './datosIniciales.js';

const crearMazoConConsignas = async ({ consignas, ...datosMazo }) => {
  const mazo = await Mazo.create(datosMazo);
  const tarjetas = consignas.map((texto) => ({ texto, tipo: 'consigna', mazoId: mazo.id }));
  await Tarjeta.bulkCreate(tarjetas);
};

const sembrarMazos = async () => {
  if ((await Mazo.count()) > 0) return;
  for (const mazo of MAZOS_INICIALES) await crearMazoConConsignas(mazo);
  console.log('🌱 Mazos iniciales creados');
};

const sembrarPuntajes = () =>
  Configuracion.findOrCreate({ where: { clave: 'puntajes' }, defaults: { valor: PUNTAJES_POR_DEFECTO } });

export const sembrar = async () => {
  await sembrarMazos();
  await sembrarPuntajes();
};
