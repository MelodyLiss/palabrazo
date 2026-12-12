// Avances automáticos de la partida: temporizador de ronda y cierre cuando todos están listos.
import { ETAPAS } from '../juego/tresEnMente/constantesJuego.js';
import { cerrarRonda } from '../juego/tresEnMente/rondas.js';
import { todosListos, marcaDeRonda } from '../juego/tresEnMente/escritura.js';
import { todosPropusieron, cerrarPropuestas } from '../juego/tresEnMente/propuestas.js';
import { idsEnJuego } from '../juego/tresEnMente/accionesPartida.js';
import { todosVotaron, cerrarVotacion } from '../juego/tresEnMente/revelacion/votacion.js';
import { difundirSala } from './difundirSala.js';

export const cerrarRondaYAvisar = (io, sala) => {
  cerrarRonda(sala.partida, sala.configuracion);
  programarTemporizador(io, sala);
  difundirSala(io, sala);
};

// Si la ronda tiene tiempo, la cierra sola al terminar (si sigue siendo la misma ronda).
export const programarTemporizador = (io, sala) => {
  clearTimeout(sala.temporizadorRonda);
  const { partida } = sala;
  if (partida?.etapa !== ETAPAS.escribiendo || !partida.finRonda) return;
  const marca = marcaDeRonda(partida);
  sala.temporizadorRonda = setTimeout(() => {
    if (partida.etapa === ETAPAS.escribiendo && marcaDeRonda(partida) === marca) cerrarRondaYAvisar(io, sala);
  }, partida.finRonda - Date.now());
};

// Revisa si todos terminaron (listos o con propuesta) y avanza; si no, solo difunde.
export const avanzarSiCorresponde = async (io, sala) => {
  const { partida } = sala;
  const enJuego = idsEnJuego(sala);
  if (partida?.etapa === ETAPAS.escribiendo && todosListos(partida, enJuego)) return cerrarRondaYAvisar(io, sala);
  if (partida?.etapa === ETAPAS.revelacion && todosVotaron(partida, enJuego)) cerrarVotacion(partida, enJuego);
  if (partida?.etapa === ETAPAS.proponiendo && enJuego.length && todosPropusieron(partida, enJuego)) {
    await cerrarPropuestas(partida, sala.configuracion);
    programarTemporizador(io, sala);
  }
  difundirSala(io, sala);
};
