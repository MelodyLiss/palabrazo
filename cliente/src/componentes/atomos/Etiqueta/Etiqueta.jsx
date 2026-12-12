// Átomo: etiqueta pequeña (contadores, estados).
import './Etiqueta.css';

export const Etiqueta = ({ children, color = 'amarillo' }) => (
  <span className={`etiqueta etiqueta--${color}`}>{children}</span>
);
