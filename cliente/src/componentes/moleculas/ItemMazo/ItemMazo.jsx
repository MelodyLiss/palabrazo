// Molécula: mazo en la lista del admin (seleccionar, activar, eliminar).
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import { Interruptor } from '../../atomos/Interruptor/Interruptor.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import './ItemMazo.css';

export const ItemMazo = ({ mazo, seleccionado, alSeleccionar, alAlternar, alEliminar }) => (
  <li className={`item-mazo item-mazo--${mazo.color} ${seleccionado ? 'item-mazo--seleccionado' : ''}`}>
    <button type="button" className="item-mazo__nombre" onClick={alSeleccionar}>
      {mazo.nombre}
    </button>
    <Etiqueta color="blanco">{mazo.cantidadTarjetas}</Etiqueta>
    <Interruptor activo={mazo.activo} alCambiar={alAlternar} titulo="Activar / desactivar mazo" />
    <Boton variante="blanco" tamano="chico" onClick={alEliminar} title="Eliminar mazo">
      ✕
    </Boton>
  </li>
);
