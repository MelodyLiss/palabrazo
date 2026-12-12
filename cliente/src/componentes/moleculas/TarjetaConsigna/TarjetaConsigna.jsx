// Molécula: tarjeta que muestra la consigna de la ronda (o un texto con su propia etiqueta).
import './TarjetaConsigna.css';

export const TarjetaConsigna = ({ ronda, texto, color = 'fucsia', etiqueta = `Ronda ${ronda}` }) => (
  <article className={`tarjeta-consigna tarjeta-consigna--${color}`}>
    <span className="tarjeta-consigna__ronda">{etiqueta}</span>
    <p className="tarjeta-consigna__texto">{texto}</p>
  </article>
);
