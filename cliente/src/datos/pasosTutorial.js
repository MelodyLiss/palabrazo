// Contenido del tutorial de Tres en Mente: una viñeta por paso.
// "ilustracion" indica qué dibujo muestra IlustracionTutorial.
export const PASOS_TUTORIAL = [
  {
    titulo: '¡Piensa igual que los demás!',
    texto: 'De 3 a 10 jugadores. Gana quien más coincida con el resto: no se trata de ser original, sino de adivinar lo que pondrán los otros.',
    ilustracion: 'jugadores',
    color: 'amarillo',
  },
  {
    titulo: 'Todos reciben la misma consigna',
    texto: 'Cada ronda aparece una consigna. Todos responden la misma, cada uno en su celular y sin mirar al vecino.',
    ilustracion: 'consigna',
    color: 'fucsia',
  },
  {
    titulo: 'Escribe 3 respuestas',
    texto: 'Elige 3 casillas libres de tu tablero de 3×3 y escribe una respuesta en cada una. ¡El lugar importa! Piensa dónde la pondrían los demás.',
    ilustracion: 'escribir',
    color: 'celeste',
  },
  {
    titulo: '3 rondas llenan el tablero',
    texto: 'Son 3 rondas con consignas distintas. Las casillas usadas quedan selladas, así que al final el tablero queda lleno.',
    ilustracion: 'tableroLleno',
    color: 'naranja',
  },
  {
    titulo: '¡A revelar!',
    texto: 'Por turnos, cada jugador muestra sus respuestas. Las cartas están boca abajo y el anfitrión las da vuelta una por una.',
    ilustracion: 'voltear',
    color: 'fucsia',
  },
  {
    titulo: '¿Tienes la misma?',
    texto: 'Cuando se voltea una carta, toca tu carta si pusiste lo mismo o aprieta "No tengo". Si es idéntica coincide sola; si es parecida (gato / gatito) todos votan si vale.',
    ilustracion: 'coincidir',
    color: 'celeste',
  },
  {
    titulo: 'Círculos, estrellas y 3 en raya',
    texto: 'Cada coincidencia gana un círculo (1 punto). Si además está en la misma casilla, ¡estrella! (3 puntos). Y cada 3 en raya de círculos suma 3 puntos más.',
    ilustracion: 'puntaje',
    color: 'verde',
  },
  {
    titulo: '¡Gana quien más sume!',
    texto: 'Al final de cada vuelta se cuentan los puntos y se suman al marcador. Después de la última vuelta, ¡se corona al ganador!',
    ilustracion: 'ganador',
    color: 'amarillo',
  },
];
