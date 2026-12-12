// Ciclo de vueltas y rondas: comenzar, iniciar ronda, cerrar ronda y pasar de vuelta.
import { ETAPAS, RONDAS_POR_VUELTA } from './constantesJuego.js';
import { crearTableroVacio } from './estadoPartida.js';
import { iniciarRevelacion } from './revelacion/turnosRevelacion.js';

const reiniciarTableros = (partida, jugadorIds) => {
  partida.tableros = Object.fromEntries(jugadorIds.map((id) => [id, crearTableroVacio()]));
};

export const iniciarRonda = (partida, numero, configuracion) => {
  partida.ronda = numero;
  partida.etapa = ETAPAS.escribiendo;
  partida.consignaActual = partida.consignasVuelta[numero - 1];
  partida.borradores = {};
  partida.listos.clear();
  partida.finRonda =
    configuracion.modoTiempo === 'conTiempo' ? Date.now() + configuracion.segundosPorRonda * 1000 : null;
};

// Prepara una vuelta nueva. En modo banco arranca la ronda 1; en modo jugadores pide propuestas.
export const comenzarVuelta = (partida, jugadorIds, configuracion) => {
  partida.vuelta += 1;
  partida.ronda = 0;
  partida.consignaActual = null;
  partida.listos.clear();
  reiniciarTableros(partida, jugadorIds);
  if (configuracion.origenConsignas === 'jugadores') {
    partida.etapa = ETAPAS.proponiendo;
    partida.propuestas = {};
    return;
  }
  partida.consignasVuelta = partida.colaConsignas.splice(0, RONDAS_POR_VUELTA);
  iniciarRonda(partida, 1, configuracion);
};

// Copia los borradores al tablero (ya no se pueden cambiar).
const bloquearBorradores = (partida) => {
  for (const [jugadorId, borrador] of Object.entries(partida.borradores)) {
    const tablero = (partida.tableros[jugadorId] ??= crearTableroVacio());
    for (const [casilla, texto] of Object.entries(borrador)) tablero[casilla] = { texto: texto.trim(), ronda: partida.ronda };
  }
  partida.borradores = {};
};

// Tras la 3ª ronda empieza la revelación de respuestas.
export const cerrarRonda = (partida, configuracion) => {
  bloquearBorradores(partida);
  partida.finRonda = null;
  if (partida.ronda < RONDAS_POR_VUELTA) return iniciarRonda(partida, partida.ronda + 1, configuracion);
  partida.consignaActual = null;
  iniciarRevelacion(partida);
};

export const esUltimaVuelta = (partida) => partida.vuelta >= partida.totalVueltas;

export const terminarPartida = (partida) => {
  partida.etapa = ETAPAS.fin;
};
