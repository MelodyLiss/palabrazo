// Molécula: cómo se formó el puntaje de un tablero (cantidad × valor de cada marca).
import './DesglosePuntaje.css';

const Item = ({ simbolo, cantidad, valor }) => (
  <li className="desglose-puntaje__item">
    <span>{simbolo}</span> {cantidad} × {valor}
  </li>
);

export const DesglosePuntaje = ({ detalle, valores }) => (
  <div className="desglose-puntaje">
    <ul className="desglose-puntaje__lista">
      <Item simbolo="⭕" cantidad={detalle.circulos} valor={valores.circulo} />
      <Item simbolo="⭐" cantidad={detalle.estrellas} valor={valores.estrella} />
      <Item simbolo="3 en raya" cantidad={detalle.lineas.length} valor={valores.tresEnRaya} />
    </ul>
    <strong className="desglose-puntaje__total">{detalle.total} pts</strong>
  </div>
);
