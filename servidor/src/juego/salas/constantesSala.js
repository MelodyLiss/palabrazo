// Reglas fijas de las salas.
export const MINIMO_JUGADORES = 3;
export const MAXIMO_JUGADORES = 10;
export const LARGO_CODIGO = 5;
export const LARGO_MAXIMO_APODO = 16;
export const MINUTOS_LIMPIEZA_SALA_VACIA = 30;
// Tiempo que se espera a un jugador desconectado (ej.: recargó la página) antes de avanzar sin él.
export const SEGUNDOS_GRACIA_DESCONEXION = 10;

export const COLORES_JUGADOR = [
  'amarillo', 'fucsia', 'celeste', 'naranja', 'verde',
  'morado', 'rojo', 'azul', 'lima', 'rosa',
];

export const FASES = {
  espera: 'espera',
  juego: 'juego',
};
