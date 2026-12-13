// Molécula: una viñeta del tutorial (número, título, dibujo y explicación). Entra de golpe
// cada vez que cambia de paso.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { IlustracionTutorial } from '../IlustracionTutorial/IlustracionTutorial.jsx';
import { animarEntradaImpacto } from '../../../animaciones/animarEntradaImpacto.js';
import './VinetaTutorial.css';

export const VinetaTutorial = ({ numero, total, titulo, texto, ilustracion, color }) => {
  const vineta = useRef(null);
  useGSAP(() => animarEntradaImpacto(vineta.current), { dependencies: [numero], revertOnUpdate: true });

  return (
    <article ref={vineta} className="vineta-tutorial">
      <header className={`vineta-tutorial__cabecera fondo-${color}`}>
        <span className="vineta-tutorial__numero">{numero}/{total}</span>
        <h3 className="vineta-tutorial__titulo">{titulo}</h3>
      </header>
      <IlustracionTutorial clave={ilustracion} />
      <p className="vineta-tutorial__texto">{texto}</p>
    </article>
  );
};
