// Orden de la revelación: ronda por ronda, jugador por jugador. El jugador en turno tiene sus
// cartas boca abajo y el anfitrión las da vuelta una por una. Se salta a quien no tenga
// respuestas pendientes (las que ya coincidieron no se vuelven a mostrar).
import { ErrorJuego } from '../../ErrorJuego.js';
import { ETAPAS, RONDAS_POR_VUELTA } from '../constantesJuego.js';
import { archivarVuelta } from '../estadoPartida.js';
import { anotarPuntajes } from '../puntaje/anotarPuntajes.js';

export const FASES_REVELACION = {
  esperando: 'esperando', // la carta actual ya se resolvió (o no se volteó ninguna)
  respondiendo: 'respondiendo', // los demás muestran su carta o dicen "no tengo"
  votando: 'votando', // se votan las respuestas parecidas, una por una
};

export const cartasDeRonda = (tablero = [], ronda) =>
  tablero.flatMap((celda, casilla) => (celda?.ronda === ronda ? [{ casilla, ...celda }] : []));

// Casillas de esa ronda que todavía no coincidieron.
export const casillasPendientes = (partida, jugadorId, ronda) =>
  cartasDeRonda(partida.tableros[jugadorId], ronda)
    .filter((carta) => !carta.circulo)
    .map((carta) => carta.casilla);

export const exigirRevelacion = (partida) => {
  if (partida.etapa !== ETAPAS.revelacion) throw new ErrorJuego('No estamos revelando respuestas');
  return partida.revelacion;
};

export const presentadorActual = (partida) => partida.revelacion.orden[partida.revelacion.indice];

// Casilla de la carta del presentador que está boca arriba ahora.
export const casillaActual = ({ revelacion }) => revelacion.cartas[revelacion.volteadas - 1];

const terminarRevelacion = (partida) => {
  partida.etapa = ETAPAS.resumen;
  anotarPuntajes(partida);
  archivarVuelta(partida);
};

const prepararTurno = (revelacion, casillas) =>
  Object.assign(revelacion, {
    cartas: casillas,
    volteadas: 0,
    fase: FASES_REVELACION.esperando,
    respuestas: {}, // jugadorId -> casilla | null ("no tengo")
    pendientes: [], // respuestas parecidas que esperan votación
    resultados: [], // lo resuelto para la carta actual
    lanzamiento: null, // votación en curso
  });

export const avanzarPresentador = (partida) => {
  const revelacion = partida.revelacion;
  for (;;) {
    revelacion.indice += 1;
    if (revelacion.indice >= revelacion.orden.length) {
      revelacion.ronda += 1;
      revelacion.indice = 0;
      if (revelacion.ronda > RONDAS_POR_VUELTA) return terminarRevelacion(partida);
    }
    const pendientes = casillasPendientes(partida, presentadorActual(partida), revelacion.ronda);
    if (pendientes.length) return prepararTurno(revelacion, pendientes);
  }
};

export const iniciarRevelacion = (partida) => {
  partida.etapa = ETAPAS.revelacion;
  partida.revelacion = { ronda: 1, orden: Object.keys(partida.tableros), indice: -1, ultimoResultado: null };
  avanzarPresentador(partida);
};
