// Átomo: contenedor blanco con borde grueso y sombra dura.
import './Caja.css';

export const Caja = ({ children, como: Elemento = 'section', className = '' }) => (
  <Elemento className={`caja ${className}`}>{children}</Elemento>
);
