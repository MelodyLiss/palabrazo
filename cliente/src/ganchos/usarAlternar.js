// Valor verdadero/falso que se invierte solo cada cierto tiempo (para demostraciones animadas).
import { useEffect, useState } from 'react';

export const usarAlternar = (intervaloMs) => {
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    const reloj = setInterval(() => setActivo((previo) => !previo), intervaloMs);
    return () => clearInterval(reloj);
  }, [intervaloMs]);
  return activo;
};
