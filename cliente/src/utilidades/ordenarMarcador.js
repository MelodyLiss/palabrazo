// Ordena a los jugadores por puntos (mayor primero). Los empatados comparten posición.
export const ordenarMarcador = (jugadores, marcador = {}) => {
  const filas = jugadores
    .map((jugador) => ({ jugador, total: marcador[jugador.id] ?? 0 }))
    .sort((a, b) => b.total - a.total);
  return filas.map((fila) => ({ ...fila, posicion: filas.findIndex((otra) => otra.total === fila.total) + 1 }));
};
