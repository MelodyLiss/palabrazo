// Tableros de ejemplo para el tutorial: { casilla: [texto, ronda, marcas] } → arreglo de 9.
const armarTablero = (celdas) =>
  Array.from({ length: 9 }, (_, casilla) => {
    const celda = celdas[casilla];
    if (!celda) return null;
    const [texto, ronda, marcas = ''] = celda;
    return { texto, ronda, circulo: marcas.includes('o'), estrella: marcas.includes('*') };
  });

export const TABLERO_RONDA_1 = armarTablero({ 0: ['manzana', 1], 4: ['frutilla', 1], 8: ['cereza', 1] });

export const TABLERO_LLENO = armarTablero({
  0: ['manzana', 1], 1: ['perro', 2], 2: ['Chile', 3],
  3: ['gato', 2], 4: ['frutilla', 1], 5: ['Japón', 3],
  6: ['Perú', 3], 7: ['loro', 2], 8: ['cereza', 1],
});

export const TABLERO_PUNTAJE = armarTablero({
  0: ['manzana', 1, 'o*'], 1: ['perro', 2, 'o'], 2: ['Chile', 3, 'o'],
  3: ['gato', 2], 4: ['frutilla', 1, 'o'], 5: ['Japón', 3],
  6: ['Perú', 3], 7: ['loro', 2], 8: ['cereza', 1],
});

export const LINEA_PUNTAJE = [0, 1, 2];
