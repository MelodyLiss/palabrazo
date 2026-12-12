// Carga datos con una función async y permite recargarlos.
// Si la sesión expira (401), avisa con alExpirar.
import { useCallback, useEffect, useState } from 'react';

export const usarRecurso = (cargar, dependencias, alExpirar) => {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');

  const recargar = useCallback(async () => {
    try {
      setDatos(await cargar());
      setError('');
    } catch (fallo) {
      if (fallo.estado === 401) alExpirar?.();
      setError(fallo.message);
    }
  }, dependencias);

  useEffect(() => {
    recargar();
  }, [recargar]);

  return { datos, error, recargar };
};
