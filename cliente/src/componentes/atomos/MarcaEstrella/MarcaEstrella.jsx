// Átomo: estrella rellena que aparece girando (coincidencia en la misma casilla).
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import './MarcaEstrella.css';

export const MarcaEstrella = () => {
  const estrella = useRef(null);
  useGSAP(() => {
    gsap.from(estrella.current, { scale: 0, rotate: -180, duration: 0.6, delay: 0.4, ease: 'back.out(3)' });
  }, []);

  return (
    <span ref={estrella} className="marca-estrella" aria-label="Estrella">
      ★
    </span>
  );
};
