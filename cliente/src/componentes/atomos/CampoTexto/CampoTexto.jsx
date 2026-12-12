// Átomo: campo de texto con borde marcado.
import './CampoTexto.css';

export const CampoTexto = ({ valor, alCambiar, ...resto }) => (
  <input
    className="campo-texto"
    value={valor}
    onChange={(evento) => alCambiar?.(evento.target.value)}
    {...resto}
  />
);
