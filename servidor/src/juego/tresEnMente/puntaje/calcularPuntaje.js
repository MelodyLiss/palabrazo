// Puntaje de un tablero: círculo + estrella (acumulables) + 3 en raya por línea de círculos.
const LINEAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6], // diagonales
];

const contar = (tablero, marca) => tablero.filter((celda) => celda?.[marca]).length;

export const lineasCompletas = (tablero) => LINEAS.filter((linea) => linea.every((casilla) => tablero[casilla]?.circulo));

export const puntajeTablero = (tablero, valores) => {
  const circulos = contar(tablero, 'circulo');
  const estrellas = contar(tablero, 'estrella');
  const lineas = lineasCompletas(tablero);
  const total = circulos * valores.circulo + estrellas * valores.estrella + lineas.length * valores.tresEnRaya;
  return { circulos, estrellas, lineas, total };
};
