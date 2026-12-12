// Orden de la revelación: ronda por ronda, jugador por jugador (se saltan los que no tienen
// respuestas pendientes: las que ya coincidieron no se vuelven a mostrar).
import { ErrorJuego } from '../../ErrorJuego.js';
import { ETAPAS, RONDAS_POR_VUELTA } from '../constantesJuego.js';
import { archivarVuelta } from '../estadoPartida.js';
import { anotarPuntajes } from '../puntaje/anotarPuntajes.js';

export const cartasDeRonda = (tablero = [], ronda) =>
  tablero.flatMap((celda, casilla) => (celda?.ronda === ronda ? [{ casilla, ...celda }] : []));

const casillasPendientes = (partida, jugadorId, ronda) =>
  cartasDeRonda(partida.tableros[jugadorId], ronda)
    .filter((carta) => !carta.circulo)
    .map((carta) => carta.casilla);

export const exigirRevelacion = (partida) => {
  if (partida.etapa !== ETAPAS.revelacion) throw new ErrorJuego('No estamos revelando respuestas');
  return partida.revelacion;
};

export const presentadorActual = (partida) => partida.revelacion.orden[partida.revelacion.indice];

const terminarRevelacion = (partida) => {
  partida.etapa = ETAPAS.resumen;
  anotarPuntajes(partida);
  archivarVuelta(partida);
};

export const avanzarPresentador = (partida) => {
  const revelacion = partida.revelacion;
  revelacion.lanzamiento = null;
  for (;;) {
    revelacion.indice += 1;
    if (revelacion.indice >= revelacion.orden.length) {
      revelacion.ronda += 1;
      revelacion.indice = 0;
      if (revelacion.ronda > RONDAS_POR_VUELTA) return terminarRevelacion(partida);
    }
    const pendientes = casillasPendientes(partida, presentadorActual(partida), revelacion.ronda);
    if (pendientes.length) {
      revelacion.casillasVisibles = pendientes;
      return;
    }
  }
};

export const iniciarRevelacion = (partida) => {
  partida.etapa = ETAPAS.revelacion;
  partida.revelacion = {
    ronda: 1,
    orden: Object.keys(partida.tableros),
    indice: -1,
    casillasVisibles: [],
    lanzamiento: null,
    ultimoResultado: null,
  };
  avanzarPresentador(partida);
};
