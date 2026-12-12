// Molécula: una tarjeta (consigna o palabra) dentro de un mazo.
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import { Interruptor } from '../../atomos/Interruptor/Interruptor.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import './FilaTarjeta.css';

const COLOR_TIPO = { consigna: 'fucsia', palabra: 'celeste' };

export const FilaTarjeta = ({ tarjeta, alAlternar, alEliminar }) => (
  <li className={`fila-tarjeta ${tarjeta.activa ? '' : 'fila-tarjeta--inactiva'}`}>
    <Etiqueta color={COLOR_TIPO[tarjeta.tipo]}>{tarjeta.tipo}</Etiqueta>
    <span className="fila-tarjeta__texto">{tarjeta.texto}</span>
    <Interruptor activo={tarjeta.activa} alCambiar={alAlternar} titulo="Activar / desactivar tarjeta" />
    <Boton variante="blanco" tamano="chico" onClick={alEliminar} title="Eliminar tarjeta">
      ✕
    </Boton>
  </li>
);
