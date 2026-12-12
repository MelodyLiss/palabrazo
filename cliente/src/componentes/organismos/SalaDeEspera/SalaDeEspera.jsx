// Organismo: sala de espera completa (código, jugadores, configuración, acciones).
import { useNavigate } from 'react-router-dom';
import { PlantillaSala } from '../../plantillas/PlantillaSala/PlantillaSala.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { CodigoSala } from '../../moleculas/CodigoSala/CodigoSala.jsx';
import { ListaJugadores } from '../ListaJugadores/ListaJugadores.jsx';
import { PanelConfiguracion } from '../PanelConfiguracion/PanelConfiguracion.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';

export const SalaDeEspera = () => {
  const { sala, jugadorId, esAnfitrion, configurar, iniciar, salir } = usarSala();
  const { ejecutar, error } = usarAccion();
  const navegar = useNavigate();

  const abandonar = async () => {
    await salir();
    navegar('/');
  };

  return (
    <PlantillaSala
      encabezado={
        <>
          <Titulo nivel={2}>Tres en Mente</Titulo>
          <CodigoSala codigo={sala.codigo} />
        </>
      }
      izquierda={<ListaJugadores jugadores={sala.jugadores} anfitrionId={sala.anfitrionId} jugadorId={jugadorId} />}
      derecha={
        <PanelConfiguracion
          configuracion={sala.configuracion}
          editable={esAnfitrion}
          alCambiar={(cambios) => ejecutar(() => configurar(cambios))}
        />
      }
      acciones={
        <>
          <MensajeError mensaje={error} />
          <Boton variante="blanco" onClick={abandonar}>Salir</Boton>
          {esAnfitrion ? (
            <Boton variante="fucsia" onClick={() => ejecutar(iniciar)}>¡Comenzar!</Boton>
          ) : (
            <Titulo nivel={3} color="blanco">Esperando al anfitrión…</Titulo>
          )}
        </>
      }
    />
  );
};
