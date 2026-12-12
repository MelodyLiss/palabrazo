// Texto del ganador o de los empatados en el primer lugar.
export const nombrarGanadores = (filasOrdenadas) => {
  const primeros = filasOrdenadas.filter((fila) => fila.posicion === 1).map((fila) => fila.jugador.apodo);
  if (primeros.length === 0 || filasOrdenadas[0].total === 0) return ''; // nadie sumó: sin ganador
  if (primeros.length === 1) return `¡Gana ${primeros[0]}!`;
  return `¡Empate: ${primeros.slice(0, -1).join(', ')} y ${primeros.at(-1)}!`;
};
