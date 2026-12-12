// El anfitrión da vuelta la siguiente carta del jugador en turno.
import { ErrorJuego } from '../../ErrorJuego.js';
import { exigirRevelacion, FASES_REVELACION } from './turnosRevelacion.js';

export const voltearCarta = (partida) => {
  const revelacion = exigirRevelacion(partida);
  if (revelacion.fase !== FASES_REVELACION.esperando) throw new ErrorJuego('Primero terminemos con la carta actual');
  if (revelacion.volteadas >= revelacion.cartas.length) throw new ErrorJuego('Ya se mostraron todas sus respuestas');
  Object.assign(revelacion, {
    volteadas: revelacion.volteadas + 1,
    fase: FASES_REVELACION.respondiendo,
    respuestas: {},
    pendientes: [],
    resultados: [],
  });
};
