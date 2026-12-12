// Átomo: título con tipografía de cómic y contorno.
import './Titulo.css';

export const Titulo = ({ children, nivel = 1, color = 'amarillo' }) => {
  const Etiqueta = `h${nivel}`;
  return <Etiqueta className={`titulo titulo--${nivel} titulo--${color}`}>{children}</Etiqueta>;
};
