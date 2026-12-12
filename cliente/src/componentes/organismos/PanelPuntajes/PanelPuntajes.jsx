// Organismo: edición de los valores de puntaje del juego.
import { useEffect, useState } from 'react';
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { CampoTexto } from '../../atomos/CampoTexto/CampoTexto.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { CampoConEtiqueta } from '../../moleculas/CampoConEtiqueta/CampoConEtiqueta.jsx';
import { usarRecurso } from '../../../ganchos/usarRecurso.js';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import * as api from '../../../servicios/apiAdmin.js';
import './PanelPuntajes.css';

const CAMPOS = [
  { clave: 'circulo', etiqueta: '⭕ Círculo' },
  { clave: 'estrella', etiqueta: '⭐ Estrella' },
  { clave: 'tresEnRaya', etiqueta: '✖✖✖ 3 en raya' },
];

export const PanelPuntajes = ({ token, alExpirar }) => {
  const { datos, error: errorCarga } = usarRecurso(() => api.obtenerPuntajes(token), [token], alExpirar);
  const [valores, setValores] = useState({});
  const [guardado, setGuardado] = useState(false);
  const { ejecutar, error } = usarAccion(alExpirar);

  useEffect(() => {
    if (datos) setValores(datos);
  }, [datos]);

  const cambiar = (clave, valor) => {
    setGuardado(false);
    setValores((previos) => ({ ...previos, [clave]: valor }));
  };

  const guardar = () =>
    ejecutar(async () => {
      setValores(await api.guardarPuntajes(token, valores));
      setGuardado(true);
    });

  return (
    <Caja className="panel-puntajes">
      <Titulo nivel={3} color="fucsia">Puntajes</Titulo>
      <MensajeError mensaje={error || errorCarga} />
      <div className="panel-puntajes__campos">
        {CAMPOS.map(({ clave, etiqueta }) => (
          <CampoConEtiqueta key={clave} etiqueta={etiqueta}>
            <CampoTexto type="number" min="0" valor={valores[clave] ?? ''} alCambiar={(valor) => cambiar(clave, valor)} />
          </CampoConEtiqueta>
        ))}
      </div>
      <div className="panel-puntajes__acciones">
        <Boton variante="naranja" onClick={guardar}>Guardar</Boton>
        {guardado && <Etiqueta color="verde">¡Guardado!</Etiqueta>}
      </div>
    </Caja>
  );
};
