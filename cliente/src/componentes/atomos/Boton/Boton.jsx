// Átomo: botón neobrutalista con variantes de color y tamaño.
import { animarPresion } from '../../../animaciones/animarPresion.js';
import { reproducirSonido } from '../../../sonidos/reproducirSonido.js';
import './Boton.css';

export const Boton = ({ children, variante = 'amarillo', tamano = 'normal', onClick, ...resto }) => {
  const manejarClic = (evento) => {
    animarPresion(evento.currentTarget);
    reproducirSonido('click');
    onClick?.(evento);
  };

  return (
    <button className={`boton boton--${variante} boton--${tamano}`} onClick={manejarClic} {...resto}>
      {children}
    </button>
  );
};
