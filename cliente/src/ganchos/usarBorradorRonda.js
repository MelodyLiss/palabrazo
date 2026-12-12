// Respuestas de la ronda en curso: estado local inmediato y envío al servidor con pausa.
import { useEffect, useRef, useState } from 'react';
import { escribirRespuesta } from '../servicios/accionesJuego.js';

const PAUSA_ENVIO_MS = 350;

const cancelarPendientes = (pendientes) => Object.values(pendientes).forEach(clearTimeout);

export const usarBorradorRonda = (borradoresServidor, claveRonda) => {
  const [borradores, setBorradores] = useState(borradoresServidor);
  const [error, setError] = useState('');
  const pendientes = useRef({});

  // Al empezar otra ronda (o reconectar) se descarta lo pendiente y se toma lo del servidor.
  useEffect(() => {
    cancelarPendientes(pendientes.current);
    pendientes.current = {};
    setBorradores(borradoresServidor);
    setError('');
  }, [claveRonda]);

  const enviar = async (casilla, texto) => {
    try {
      await escribirRespuesta(casilla, texto, claveRonda);
      setError('');
    } catch (fallo) {
      setError(fallo.message);
    }
  };

  const escribir = (casilla, texto) => {
    setBorradores((previos) => {
      const siguientes = { ...previos, [casilla]: texto };
      if (!texto) delete siguientes[casilla];
      return siguientes;
    });
    clearTimeout(pendientes.current[casilla]);
    pendientes.current[casilla] = setTimeout(() => {
      delete pendientes.current[casilla];
      enviar(casilla, texto);
    }, PAUSA_ENVIO_MS);
  };

  // Envía ya lo que está esperando (por ejemplo, antes de marcar "listo").
  const vaciarPendientes = () => {
    const casillas = Object.keys(pendientes.current);
    cancelarPendientes(pendientes.current);
    pendientes.current = {};
    return Promise.all(casillas.map((casilla) => enviar(Number(casilla), borradores[casilla] ?? '')));
  };

  return { borradores, escribir, vaciarPendientes, error };
};
