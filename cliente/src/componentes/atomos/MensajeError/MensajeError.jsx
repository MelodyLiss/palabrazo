// Átomo: globo de error estilo cómic. No se muestra si no hay mensaje.
import './MensajeError.css';

export const MensajeError = ({ mensaje }) =>
  mensaje ? (
    <p className="mensaje-error" role="alert">
      ¡Ups! {mensaje}
    </p>
  ) : null;
