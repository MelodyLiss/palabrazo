// Molécula: tarjeta que muestra la consigna de la ronda (o un texto con su propia etiqueta).
// Si recibe "categoria" muestra de qué mazo viene; categoria null = la escribió un jugador.
import './TarjetaConsigna.css';

const DE_LOS_JUGADORES = { nombre: 'De los jugadores', color: 'blanco' };

// Si el mazo es del mismo color que la tarjeta, la etiqueta va en blanco para que se distinga.
const EtiquetaCategoria = ({ categoria, colorTarjeta }) => {
  const { nombre, color } = categoria ?? DE_LOS_JUGADORES;
  const fondo = color === colorTarjeta ? 'blanco' : color;
  return (
    <span className={`tarjeta-consigna__categoria fondo-${fondo}`}>
      <span aria-hidden="true">📚 </span>{nombre}
    </span>
  );
};

export const TarjetaConsigna = ({ ronda, texto, color = 'fucsia', etiqueta = `Ronda ${ronda}`, categoria }) => (
  <article className={`tarjeta-consigna tarjeta-consigna--${color}`}>
    <span className="tarjeta-consigna__ronda">{etiqueta}</span>
    {categoria !== undefined && <EtiquetaCategoria categoria={categoria} colorTarjeta={color} />}
    <p className="tarjeta-consigna__texto">{texto}</p>
  </article>
);
