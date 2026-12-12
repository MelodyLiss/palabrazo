// Organismo: tarjetas del mazo seleccionado, con alta, activación y borrado.
import { useState } from 'react';
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { FilaTarjeta } from '../../moleculas/FilaTarjeta/FilaTarjeta.jsx';
import { FormularioEnLinea } from '../../moleculas/FormularioEnLinea/FormularioEnLinea.jsx';
import { usarRecurso } from '../../../ganchos/usarRecurso.js';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import * as api from '../../../servicios/apiAdmin.js';
import './ListaTarjetas.css';

const TIPOS = ['consigna', 'palabra'];

export const ListaTarjetas = ({ token, mazo, alCambiar, alExpirar }) => {
  const [tipo, setTipo] = useState('consigna');
  const { datos, error: errorCarga, recargar } = usarRecurso(
    () => api.listarTarjetas(token, mazo.id),
    [token, mazo.id],
    alExpirar,
  );
  const { ejecutar, error } = usarAccion(alExpirar);

  const ejecutarYRecargar = (accion) =>
    ejecutar(async () => {
      await accion();
      await recargar();
      alCambiar();
    });

  const crear = (texto) => ejecutarYRecargar(() => api.crearTarjeta(token, { texto, tipo, mazoId: mazo.id }));
  const alternar = (tarjeta, activa) => ejecutarYRecargar(() => api.actualizarTarjeta(token, tarjeta.id, { activa }));
  const eliminar = (tarjeta) => ejecutarYRecargar(() => api.eliminarTarjeta(token, tarjeta.id));

  return (
    <Caja className="lista-tarjetas">
      <Titulo nivel={3} color="celeste">{mazo.nombre}</Titulo>
      <MensajeError mensaje={error || errorCarga} />
      <ul className="lista-tarjetas__lista">
        {(datos ?? []).map((tarjeta) => (
          <FilaTarjeta
            key={tarjeta.id}
            tarjeta={tarjeta}
            alAlternar={(activa) => alternar(tarjeta, activa)}
            alEliminar={() => eliminar(tarjeta)}
          />
        ))}
      </ul>
      <div className="lista-tarjetas__tipos">
        {TIPOS.map((opcion) => (
          <Boton
            key={opcion}
            tamano="chico"
            variante={opcion === tipo ? 'fucsia' : 'blanco'}
            onClick={() => setTipo(opcion)}
          >
            {opcion}
          </Boton>
        ))}
      </div>
      <FormularioEnLinea placeholder={`Nueva ${tipo}`} alEnviar={crear} />
    </Caja>
  );
};
