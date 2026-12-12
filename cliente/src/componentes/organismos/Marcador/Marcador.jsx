// Organismo: marcador ordenado. Las filas entran de golpe y los totales se cuentan solos.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { FilaMarcador } from '../../moleculas/FilaMarcador/FilaMarcador.jsx';
import { animarEntradaImpacto } from '../../../animaciones/animarEntradaImpacto.js';
import { animarConteo } from '../../../animaciones/animarConteo.js';
import './Marcador.css';

const animarFilas = (lista) => {
  animarEntradaImpacto(lista.querySelectorAll('.fila-marcador'), 0.3);
  lista.querySelectorAll('.fila-marcador__total').forEach((total, indice) =>
    animarConteo(total, Number(total.dataset.total), 0.5 + indice * 0.12));
};

export const Marcador = ({ titulo = 'Marcador', filas, ganados, detalleVueltas }) => {
  const lista = useRef(null);
  useGSAP(() => animarFilas(lista.current), { scope: lista });

  return (
    <Caja className="marcador">
      <Titulo nivel={3}>{titulo}</Titulo>
      <ol ref={lista} className="marcador__lista">
        {filas.map(({ jugador, total, posicion }) => (
          <FilaMarcador
            key={jugador.id}
            posicion={posicion}
            jugador={jugador}
            total={total}
            ganado={ganados?.[jugador.id]}
            detalleVueltas={detalleVueltas?.(jugador.id)}
          />
        ))}
      </ol>
    </Caja>
  );
};
