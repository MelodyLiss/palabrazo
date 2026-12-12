// Paso a paso para lanzar una coincidencia: 1) elijo mi respuesta, 2) elijo con cuál coincide.
import { useEffect, useState } from 'react';
import { lanzarRespuesta } from '../servicios/accionesJuego.js';

export const usarSeleccionLanzamiento = (revelacion, ejecutar) => {
  const [miCasilla, setMiCasilla] = useState(null);
  const turno = `${revelacion.ronda}-${revelacion.presentadorId}`;
  const unicaObjetivo = revelacion.cartasPresentador.length === 1 ? revelacion.cartasPresentador[0].casilla : null;

  // Al cambiar de turno o al abrirse una votación se limpia la selección.
  useEffect(() => setMiCasilla(null), [turno, revelacion.lanzamiento?.id]);

  const lanzar = (propia, objetivo) => ejecutar(() => lanzarRespuesta(propia, objetivo));

  const elegirMia = (casilla) => {
    if (unicaObjetivo !== null) return lanzar(casilla, unicaObjetivo);
    setMiCasilla((actual) => (actual === casilla ? null : casilla));
  };

  const elegirObjetivo = (casilla) => {
    if (miCasilla !== null) lanzar(miCasilla, casilla);
  };

  return { miCasilla, elegirMia, elegirObjetivo };
};
