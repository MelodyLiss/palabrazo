// Avanza y retrocede entre pasos numerados, sin salirse del rango.
import { useState } from 'react';

export const usarPasos = (total) => {
  const [paso, setPaso] = useState(0);
  const irA = (siguiente) => setPaso(Math.min(Math.max(siguiente, 0), total - 1));
  return {
    paso,
    irA,
    siguiente: () => irA(paso + 1),
    anterior: () => irA(paso - 1),
    esPrimero: paso === 0,
    esUltimo: paso === total - 1,
  };
};
