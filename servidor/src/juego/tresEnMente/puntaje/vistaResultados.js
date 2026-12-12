// Resultados públicos de la vuelta (todos los tableros ya fueron revelados) y del marcador.
const ETAPAS_CON_RESULTADOS = ['resumen', 'fin'];

const puntosPorVuelta = (historial) =>
  historial.map(({ puntajes }) =>
    Object.fromEntries(Object.entries(puntajes).map(([id, detalle]) => [id, detalle.total])));

export const vistaResultados = (partida) => {
  if (!ETAPAS_CON_RESULTADOS.includes(partida.etapa)) return null;
  return {
    tableros: partida.tableros,
    puntajes: partida.puntajesVuelta,
    marcador: partida.marcador,
    puntosPorVuelta: puntosPorVuelta(partida.historial),
  };
};
