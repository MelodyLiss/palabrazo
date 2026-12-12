// Lo que ve cada jugador durante la revelación (sin mostrar votos ajenos hasta el resultado).
import { cartasDeRonda, presentadorActual } from './turnosRevelacion.js';

const cartaPublica = (tablero, casilla) => {
  const { texto, circulo = false, estrella = false } = tablero[casilla];
  return { casilla, texto, circulo, estrella };
};

const vistaLanzamiento = (partida, lanzamiento, jugadorId) =>
  lanzamiento && {
    id: lanzamiento.id,
    lanzadorId: lanzamiento.lanzadorId,
    presentadorId: lanzamiento.presentadorId,
    cartaLanzador: cartaPublica(partida.tableros[lanzamiento.lanzadorId], lanzamiento.casillaLanzador),
    cartaPresentador: cartaPublica(partida.tableros[lanzamiento.presentadorId], lanzamiento.casillaPresentador),
    votaron: Object.keys(lanzamiento.votos),
    miVoto: lanzamiento.votos[jugadorId] ?? null,
    desempateId: lanzamiento.desempateId,
  };

const misCartasPendientes = (partida, jugadorId, ronda, presentadorId) =>
  jugadorId === presentadorId
    ? []
    : cartasDeRonda(partida.tableros[jugadorId], ronda)
        .filter((carta) => !carta.circulo)
        .map(({ casilla, texto }) => ({ casilla, texto }));

export const vistaRevelacion = (partida, jugadorId) => {
  const revelacion = partida.revelacion;
  const presentadorId = presentadorActual(partida);
  const tableroPresentador = partida.tableros[presentadorId];
  return {
    ronda: revelacion.ronda,
    consigna: partida.consignasVuelta[revelacion.ronda - 1],
    presentadorId,
    cartasPresentador: revelacion.casillasVisibles.map((casilla) => cartaPublica(tableroPresentador, casilla)),
    misCartas: misCartasPendientes(partida, jugadorId, revelacion.ronda, presentadorId),
    lanzamiento: vistaLanzamiento(partida, revelacion.lanzamiento, jugadorId),
    ultimoResultado: revelacion.ultimoResultado,
  };
};
