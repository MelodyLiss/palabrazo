// Toca los sonidos que correspondan cada vez que llega un estado nuevo de la sala.
import { useEffect, useRef } from 'react';
import { sonidosNuevos } from '../sonidos/momentosSala.js';
import { reproducirSonido } from '../sonidos/reproducirSonido.js';

const SEPARACION_MS = 180; // si tocan varios a la vez, uno tras otro

export const usarSonidosSala = (sala) => {
  const anterior = useRef(sala);
  useEffect(() => {
    sonidosNuevos(anterior.current, sala).forEach((nombre, orden) =>
      setTimeout(() => reproducirSonido(nombre), orden * SEPARACION_MS));
    anterior.current = sala;
  }, [sala]);
};
