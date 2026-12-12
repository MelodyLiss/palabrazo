// Molécula: rótulo arriba de un campo.
import './CampoConEtiqueta.css';

export const CampoConEtiqueta = ({ etiqueta, children }) => (
  <label className="campo-con-etiqueta">
    <span className="campo-con-etiqueta__texto">{etiqueta}</span>
    {children}
  </label>
);
