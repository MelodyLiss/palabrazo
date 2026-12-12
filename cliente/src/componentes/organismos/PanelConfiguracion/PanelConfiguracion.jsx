// Organismo: configuración de la partida. Solo el anfitrión puede editar; el resto la ve.
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { CampoConEtiqueta } from '../../moleculas/CampoConEtiqueta/CampoConEtiqueta.jsx';
import { SelectorOpciones } from '../../moleculas/SelectorOpciones/SelectorOpciones.jsx';
import { CampoNumero } from '../../moleculas/CampoNumero/CampoNumero.jsx';
import { usarRecurso } from '../../../ganchos/usarRecurso.js';
import { listarMazosPublicos } from '../../../servicios/apiMazos.js';
import './PanelConfiguracion.css';

const OPCIONES_TIEMPO = [
  { valor: 'sinTiempo', etiqueta: 'Sin tiempo (listo)' },
  { valor: 'conTiempo', etiqueta: 'Con tiempo' },
];

const OPCIONES_ORIGEN = [
  { valor: 'banco', etiqueta: 'Del banco' },
  { valor: 'jugadores', etiqueta: 'Las escriben los jugadores' },
];

const aOpcionesMazo = (mazos) => mazos.map(({ id, nombre, cantidadTarjetas }) => ({ valor: id, etiqueta: `${nombre} (${cantidadTarjetas})` }));

export const PanelConfiguracion = ({ configuracion, editable, alCambiar }) => {
  const { datos: mazos } = usarRecurso(listarMazosPublicos, []);
  const cambiar = (clave) => (valor) => alCambiar({ [clave]: valor });
  const { modoTiempo, segundosPorRonda, vueltas, origenConsignas, mazoIds } = configuracion;

  return (
    <Caja className="panel-configuracion">
      <Titulo nivel={3} color="celeste">Configuración</Titulo>
      {!editable && <p className="panel-configuracion__aviso">El anfitrión está configurando la partida…</p>}

      <CampoConEtiqueta etiqueta="Tiempo por ronda">
        <SelectorOpciones opciones={OPCIONES_TIEMPO} valor={modoTiempo} alCambiar={cambiar('modoTiempo')} deshabilitado={!editable} />
      </CampoConEtiqueta>

      {modoTiempo === 'conTiempo' && (
        <CampoConEtiqueta etiqueta="Segundos por ronda (15 – 600)">
          <CampoNumero valor={segundosPorRonda} alConfirmar={cambiar('segundosPorRonda')} deshabilitado={!editable} min="15" max="600" />
        </CampoConEtiqueta>
      )}

      <CampoConEtiqueta etiqueta="Vueltas (cada una = 3 rondas)">
        <CampoNumero valor={vueltas} alConfirmar={cambiar('vueltas')} deshabilitado={!editable} min="1" max="5" />
      </CampoConEtiqueta>

      <CampoConEtiqueta etiqueta="Consignas">
        <SelectorOpciones opciones={OPCIONES_ORIGEN} valor={origenConsignas} alCambiar={cambiar('origenConsignas')} deshabilitado={!editable} />
      </CampoConEtiqueta>

      {origenConsignas === 'banco' && (
        <CampoConEtiqueta etiqueta="Mazos">
          <SelectorOpciones multiple opciones={aOpcionesMazo(mazos ?? [])} valor={mazoIds} alCambiar={cambiar('mazoIds')} deshabilitado={!editable} />
        </CampoConEtiqueta>
      )}
    </Caja>
  );
};
