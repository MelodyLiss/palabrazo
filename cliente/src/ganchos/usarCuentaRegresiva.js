// Segundos que faltan a partir del "restanteMs" que manda el servidor.
import { useEffect, useState } from 'react';

const segundosHasta = (limite) => Math.max(0, Math.ceil((limite - Date.now()) / 1000));

export const usarCuentaRegresiva = (restanteMs, claveRonda) => {
  const [limite, setLimite] = useState(null);
  const [segundos, setSegundos] = useState(null);

  // Fija el límite local una vez por ronda (evita saltos por cada actualización).
  useEffect(() => {
    setLimite(restanteMs == null ? null : Date.now() + restanteMs);
  }, [claveRonda]);

  useEffect(() => {
    if (limite == null) return setSegundos(null);
    const actualizar = () => setSegundos(segundosHasta(limite));
    actualizar();
    const intervalo = setInterval(actualizar, 250);
    return () => clearInterval(intervalo);
  }, [limite]);

  return segundos;
};
