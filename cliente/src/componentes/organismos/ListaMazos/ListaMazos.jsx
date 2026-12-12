// Organismo: lista de mazos con alta, activación y borrado.
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { ItemMazo } from '../../moleculas/ItemMazo/ItemMazo.jsx';
import { FormularioEnLinea } from '../../moleculas/FormularioEnLinea/FormularioEnLinea.jsx';
import { usarRecurso } from '../../../ganchos/usarRecurso.js';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import * as api from '../../../servicios/apiAdmin.js';
import './ListaMazos.css';

const COLORES = ['amarillo', 'fucsia', 'celeste', 'naranja', 'verde'];

const colorSiguiente = (mazos) => COLORES[mazos.length % COLORES.length];

export const ListaMazos = ({ token, version, idSeleccionado, alSeleccionar, alExpirar }) => {
  const { datos, error: errorCarga, recargar } = usarRecurso(
    () => api.listarMazos(token),
    [token, version],
    alExpirar,
  );
  const { ejecutar, error } = usarAccion(alExpirar);
  const lista = datos ?? [];

  const crear = (nombre) =>
    ejecutar(async () => {
      const nuevo = await api.crearMazo(token, { nombre, color: colorSiguiente(lista) });
      await recargar();
      alSeleccionar(nuevo);
    });

  const alternar = (mazo, activo) =>
    ejecutar(async () => {
      await api.actualizarMazo(token, mazo.id, { activo });
      await recargar();
    });

  const eliminar = (mazo) => {
    if (!window.confirm(`¿Eliminar el mazo "${mazo.nombre}" y todas sus tarjetas?`)) return;
    ejecutar(async () => {
      await api.eliminarMazo(token, mazo.id);
      if (mazo.id === idSeleccionado) alSeleccionar(null);
      await recargar();
    });
  };

  return (
    <Caja className="lista-mazos">
      <Titulo nivel={3}>Mazos</Titulo>
      <MensajeError mensaje={error || errorCarga} />
      <ul className="lista-mazos__lista">
        {lista.map((mazo) => (
          <ItemMazo
            key={mazo.id}
            mazo={mazo}
            seleccionado={mazo.id === idSeleccionado}
            alSeleccionar={() => alSeleccionar(mazo)}
            alAlternar={(activo) => alternar(mazo, activo)}
            alEliminar={() => eliminar(mazo)}
          />
        ))}
      </ul>
      <FormularioEnLinea placeholder="Nuevo mazo" alEnviar={crear} maxLength={80} />
    </Caja>
  );
};
