// Punto de entrada del cliente.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Aplicacion } from './Aplicacion.jsx';
import './estilos/tokens.css';
import './estilos/base.css';
import './estilos/colores.css';
import { respetarMovimientoReducido } from './animaciones/respetarMovimientoReducido.js';

respetarMovimientoReducido();

createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <Aplicacion />
  </StrictMode>,
);
