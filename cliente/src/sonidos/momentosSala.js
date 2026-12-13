// Compara el estado anterior de la sala con el nuevo y dice qué sonidos tocan.
// Cada función revisa un solo momento del juego.
const etapa = (sala) => sala.partida?.etapa;
const revelacion = (sala) => sala.partida?.revelacion;

const entraJugador = (antes, ahora) =>
  ahora.fase === 'espera' && ahora.jugadores.length > antes.jugadores.length;

const comienza = (antes, ahora) => antes.fase === 'espera' && ahora.fase !== 'espera';

const empiezaRonda = (antes, ahora) =>
  etapa(ahora) === 'escribiendo' &&
  (etapa(antes) !== 'escribiendo' || antes.partida.ronda !== ahora.partida.ronda || antes.partida.vuelta !== ahora.partida.vuelta);

const alguienListo = (antes, ahora) =>
  etapa(antes) === 'escribiendo' && etapa(ahora) === 'escribiendo' &&
  antes.partida.ronda === ahora.partida.ronda &&
  ahora.partida.listos.length > antes.partida.listos.length;

const volteoCarta = (antes, ahora) => {
  const [previa, actual] = [revelacion(antes), revelacion(ahora)];
  return Boolean(actual && (!previa || previa.presentadorId !== actual.presentadorId || actual.indiceActual > previa.indiceActual) && actual.indiceActual >= 0);
};

const sonidoResultado = (antes, ahora) => {
  const resultado = revelacion(ahora)?.ultimoResultado;
  if (!resultado || resultado.id === revelacion(antes)?.ultimoResultado?.id) return null;
  if (resultado.estrella) return 'estrella';
  return resultado.aceptado ? 'coincide' : 'nope';
};

const abreVotacion = (antes, ahora) => {
  const lanzamiento = revelacion(ahora)?.lanzamiento;
  return Boolean(lanzamiento && lanzamiento.id !== revelacion(antes)?.lanzamiento?.id);
};

const termina = (antes, ahora) => etapa(ahora) === 'fin' && etapa(antes) !== 'fin';

export const sonidosNuevos = (antes, ahora) => {
  if (!antes || !ahora || antes.codigo !== ahora.codigo) return [];
  const empezo = comienza(antes, ahora);
  return [
    entraJugador(antes, ahora) && 'jugador-entra',
    empezo && 'comienza',
    !empezo && empiezaRonda(antes, ahora) && 'ronda',
    alguienListo(antes, ahora) && 'listo',
    volteoCarta(antes, ahora) && 'voltear',
    sonidoResultado(antes, ahora),
    abreVotacion(antes, ahora) && 'votacion',
    termina(antes, ahora) && 'ganador',
  ].filter(Boolean);
};
