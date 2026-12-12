// Organismo: cuadrícula 3×3. Bloquea las casillas de rondas anteriores y limita a 3 por ronda.
// En resultados resalta las casillas que forman 3 en raya (versión chica para ver varios).
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { CasillaTablero } from '../../moleculas/CasillaTablero/CasillaTablero.jsx';
import { animarSello } from '../../../animaciones/animarSello.js';
import './TableroTresEnMente.css';

const MAXIMO_POR_RONDA = 3;

const puedeEditar = (indice, tablero, borradores, bloqueado) => {
  if (bloqueado || tablero[indice]) return false;
  return indice in borradores || Object.keys(borradores).length < MAXIMO_POR_RONDA;
};

export const TableroTresEnMente = ({ tablero, borradores = {}, alEscribir, bloqueado = false, ronda, enRaya = [], chico = false }) => {
  const contenedor = useRef(null);

  // Al empezar una ronda nueva, "sella" las casillas de la ronda anterior.
  useGSAP(() => {
    const selladas = contenedor.current.querySelectorAll(`[data-ronda="${ronda - 1}"]`);
    if (selladas.length) animarSello(selladas);
  }, { dependencies: [ronda], scope: contenedor });

  return (
    <div ref={contenedor} className={`tablero-tres-en-mente ${chico ? 'tablero-tres-en-mente--chico' : ''}`}>
      {tablero.map((celda, indice) => (
        <CasillaTablero
          key={indice}
          numero={indice + 1}
          bloqueada={celda}
          valor={borradores[indice] ?? ''}
          editable={puedeEditar(indice, tablero, borradores, bloqueado)}
          enRaya={enRaya.includes(indice)}
          alCambiar={(texto) => alEscribir(indice, texto)}
        />
      ))}
    </div>
  );
};
