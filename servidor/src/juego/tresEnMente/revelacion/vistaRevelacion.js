// Lo que ve cada jugador durante la revelación. Las cartas boca abajo no envían su texto.
import { presentadorActual, FASES_REVELACION } from './turnosRevelacion.js';
import { cartasDisponibles } from './respuestas.js';

const cartaPublica = (tablero, casilla) => {
  const { texto, circulo = false, estrella = false } = tablero[casilla];
  return { casilla, texto, circulo, estrella };
};

const cartasPresentador = (partida, presentadorId) => {
  const { cartas, volteadas } = partida.revelacion;
  const tablero = partida.tableros[presentadorId];
  return cartas.map((casilla, indice) =>
    indice < volteadas ? { ...cartaPublica(tablero, casilla), volteada: true } : { casilla, volteada: false });
};

const vistaResultado = ({ id, jugadorId, casilla, texto, aceptado, estrella, automatica, porDesempate }) =>
  ({ id, jugadorId, casilla, texto, aceptado, estrella, automatica, porDesempate });

// Respuestas parecidas que esperan su turno de votación (incluida la que se vota ahora).
const porVotar = (partida) => {
  const { lanzamiento, pendientes } = partida.revelacion;
  return [lanzamiento, ...pendientes].filter(Boolean).map(({ jugadorId, casilla }) => ({
    jugadorId, casilla, texto: partida.tableros[jugadorId][casilla].texto, enVotacion: jugadorId === lanzamiento?.jugadorId,
  }));
};

const vistaLanzamiento = (partida, jugadorId) => {
  const { lanzamiento } = partida.revelacion;
  return lanzamiento && {
    id: lanzamiento.id,
    jugadorId: lanzamiento.jugadorId,
    presentadorId: lanzamiento.presentadorId,
    cartaJugador: cartaPublica(partida.tableros[lanzamiento.jugadorId], lanzamiento.casilla),
    cartaPresentador: cartaPublica(partida.tableros[lanzamiento.presentadorId], lanzamiento.casillaPresentador),
    votaron: Object.keys(lanzamiento.votos),
    miVoto: lanzamiento.votos[jugadorId] ?? null,
    desempateId: lanzamiento.desempateId,
  };
};

const misCartas = (partida, jugadorId, presentadorId) =>
  jugadorId === presentadorId
    ? []
    : cartasDisponibles(partida, jugadorId).map((casilla) => cartaPublica(partida.tableros[jugadorId], casilla));

export const vistaRevelacion = (partida, jugadorId) => {
  const { revelacion } = partida;
  const presentadorId = presentadorActual(partida);
  return {
    ronda: revelacion.ronda,
    consigna: partida.consignasVuelta[revelacion.ronda - 1]?.texto ?? null,
    categoria: partida.consignasVuelta[revelacion.ronda - 1]?.categoria ?? null,
    presentadorId,
    fase: revelacion.fase,
    cartas: cartasPresentador(partida, presentadorId),
    indiceActual: revelacion.volteadas - 1,
    quedanPorVoltear: revelacion.volteadas < revelacion.cartas.length,
    respondieron: Object.keys(revelacion.respuestas),
    yaRespondi: revelacion.fase === FASES_REVELACION.respondiendo ? jugadorId in revelacion.respuestas : true,
    misCartas: misCartas(partida, jugadorId, presentadorId),
    resultados: revelacion.resultados.map(vistaResultado),
    porVotar: porVotar(partida),
    lanzamiento: vistaLanzamiento(partida, jugadorId),
    ultimoResultado: revelacion.ultimoResultado && vistaResultado(revelacion.ultimoResultado),
  };
};
