// Comparte el estado de la sala con todas las páginas.
import { createContext, useContext } from 'react';
import { usarEstadoSala } from '../ganchos/usarEstadoSala.js';

const Contexto = createContext(null);

export const ProveedorSala = ({ children }) => (
  <Contexto.Provider value={usarEstadoSala()}>{children}</Contexto.Provider>
);

export const usarSala = () => useContext(Contexto);
