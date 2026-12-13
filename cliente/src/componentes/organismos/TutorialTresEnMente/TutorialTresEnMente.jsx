// Organismo: tutorial de Tres en Mente en viñetas de cómic, en una ventana encima de la sala.
// Se navega con botones, puntos o flechas del teclado; Escape lo cierra.
import { useEffect } from 'react';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { VinetaTutorial } from '../../moleculas/VinetaTutorial/VinetaTutorial.jsx';
import { PASOS_TUTORIAL } from '../../../datos/pasosTutorial.js';
import { usarPasos } from '../../../ganchos/usarPasos.js';
import './TutorialTresEnMente.css';

const usarTeclas = (acciones) => {
  useEffect(() => {
    const alPresionar = (evento) => acciones[evento.key]?.();
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [acciones]);
};

const Puntos = ({ total, actual, alElegir }) => (
  <div className="tutorial-tres-en-mente__puntos">
    {Array.from({ length: total }, (_, indice) => (
      <button
        key={indice}
        type="button"
        className={`tutorial-tres-en-mente__punto ${indice === actual ? 'tutorial-tres-en-mente__punto--actual' : ''}`}
        aria-label={`Ir al paso ${indice + 1}`}
        onClick={() => alElegir(indice)}
      />
    ))}
  </div>
);

export const TutorialTresEnMente = ({ alCerrar }) => {
  const pasos = usarPasos(PASOS_TUTORIAL.length);
  const paso = PASOS_TUTORIAL[pasos.paso];
  usarTeclas({ ArrowRight: pasos.siguiente, ArrowLeft: pasos.anterior, Escape: alCerrar });

  return (
    <div className="tutorial-tres-en-mente__fondo" role="dialog" aria-modal="true" aria-label="Cómo se juega">
      <div className="tutorial-tres-en-mente">
        <button type="button" className="tutorial-tres-en-mente__cerrar" aria-label="Cerrar tutorial" onClick={alCerrar}>✕</button>
        <VinetaTutorial numero={pasos.paso + 1} total={PASOS_TUTORIAL.length} {...paso} />
        <Puntos total={PASOS_TUTORIAL.length} actual={pasos.paso} alElegir={pasos.irA} />
        <div className="tutorial-tres-en-mente__navegacion">
          <Boton variante="blanco" onClick={pasos.anterior} disabled={pasos.esPrimero}>◀ Anterior</Boton>
          {pasos.esUltimo ? (
            <Boton variante="fucsia" onClick={alCerrar}>¡A jugar!</Boton>
          ) : (
            <Boton variante="amarillo" onClick={pasos.siguiente}>Siguiente ▶</Boton>
          )}
        </div>
      </div>
    </div>
  );
};
