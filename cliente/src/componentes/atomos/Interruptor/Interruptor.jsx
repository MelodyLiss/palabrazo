// Átomo: interruptor encendido/apagado.
import './Interruptor.css';

export const Interruptor = ({ activo, alCambiar, titulo }) => (
  <button
    type="button"
    role="switch"
    aria-checked={activo}
    title={titulo}
    className={`interruptor ${activo ? 'interruptor--activo' : ''}`}
    onClick={() => alCambiar(!activo)}
  >
    <span className="interruptor__perilla" />
  </button>
);
