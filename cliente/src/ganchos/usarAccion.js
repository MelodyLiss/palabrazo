// Ejecuta acciones async guardando el último error para mostrarlo.
import { useState } from 'react';

export const usarAccion = (alExpirar) => {
  const [error, setError] = useState('');

  const ejecutar = async (accion) => {
    try {
      setError('');
      return await accion();
    } catch (fallo) {
      if (fallo.estado === 401) alExpirar?.();
      setError(fallo.message);
    }
  };

  return { ejecutar, error };
};
