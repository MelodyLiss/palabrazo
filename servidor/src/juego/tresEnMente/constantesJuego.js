// Reglas fijas de "Tres en Mente".
export const CASILLAS = 9;
export const RONDAS_POR_VUELTA = 3;
export const RESPUESTAS_POR_RONDA = 3;
export const LARGO_MAXIMO_RESPUESTA = 60;
export const LARGO_MAXIMO_CONSIGNA = 120;

export const ETAPAS = {
  proponiendo: 'proponiendo', // cada jugador escribe una consigna libre
  escribiendo: 'escribiendo', // ronda en curso
  revelacion: 'revelacion', // se muestran respuestas y se votan coincidencias
  resumen: 'resumen', // fin de la vuelta: tableros con círculos/estrellas (y puntaje)
  fin: 'fin',
};
