// Acciones de partida que involucran a la sala: iniciar y pasar a la siguiente vuelta.
import { ErrorJuego } from '../ErrorJuego.js';
import { ETAPAS, RONDAS_POR_VUELTA } from './constantesJuego.js';
import { crearPartida } from './estadoPartida.js';
import { consignasDelBanco } from './consignasPartida.js';
import { comenzarVuelta, esUltimaVuelta, terminarPartida } from './rondas.js';
import { SEGUNDOS_GRACIA_DESCONEXION } from '../salas/constantesSala.js';
import { obtenerPuntajes } from '../../servicios/servicioConfiguracion.js';

const idsDeJugadores = (sala) => sala.jugadores.map((jugador) => jugador.id);

// Jugadores a los que se espera: conectados o desconectados hace muy poco (tiempo de gracia).
const sigueEnJuego = (jugador) =>
  jugador.conectado || Date.now() - (jugador.desconectadoEn ?? 0) < SEGUNDOS_GRACIA_DESCONEXION * 1000;

export const idsEnJuego = (sala) => sala.jugadores.filter(sigueEnJuego).map((jugador) => jugador.id);

export const crearPartidaDeSala = async (sala) => {
  const { vueltas, origenConsignas, mazoIds } = sala.configuracion;
  const partida = crearPartida(vueltas, await obtenerPuntajes());
  if (origenConsignas === 'banco') {
    partida.colaConsignas = await consignasDelBanco(mazoIds, vueltas * RONDAS_POR_VUELTA);
  }
  comenzarVuelta(partida, idsDeJugadores(sala), sala.configuracion);
  return partida;
};

export const pasarSiguienteVuelta = (sala) => {
  const { partida } = sala;
  if (partida.etapa !== ETAPAS.resumen) throw new ErrorJuego('La vuelta aún no termina');
  if (esUltimaVuelta(partida)) return terminarPartida(partida);
  comenzarVuelta(partida, idsDeJugadores(sala), sala.configuracion);
};
