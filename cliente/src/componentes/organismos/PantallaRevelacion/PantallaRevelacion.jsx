// Organismo: revelación de respuestas. El jugador en turno muestra sus cartas; los demás lanzan
// sus respuestas parecidas y todos votan.
import { PlantillaJuego } from '../../plantillas/PlantillaJuego/PlantillaJuego.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { AnuncioImpacto } from '../../moleculas/AnuncioImpacto/AnuncioImpacto.jsx';
import { CabeceraRevelacion } from '../CabeceraRevelacion/CabeceraRevelacion.jsx';
import { FilaCartas } from '../FilaCartas/FilaCartas.jsx';
import { DueloCoincidencia } from '../DueloCoincidencia/DueloCoincidencia.jsx';
import { EstadoJugadores } from '../EstadoJugadores/EstadoJugadores.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import { usarSeleccionLanzamiento } from '../../../ganchos/usarSeleccionLanzamiento.js';
import * as juego from '../../../servicios/accionesJuego.js';
import './PantallaRevelacion.css';

const textoResultado = (resultado) => {
  if (!resultado) return '';
  if (resultado.estrella) return '¡ESTRELLA!';
  return resultado.aceptado ? '¡COINCIDEN!' : '¡NOPE!';
};

const instruccion = (miCasilla, cantidadObjetivos) =>
  miCasilla === null || cantidadObjetivos === 1 ? 'Tus respuestas: toca la que se parece' : 'Ahora toca con cuál coincide ☝';

const Mesa = ({ revelacion, esMiTurno, seleccion }) => (
  <div className="pantalla-revelacion__mesa">
    <FilaCartas
      titulo={esMiTurno ? 'Tus respuestas' : 'Sus respuestas'}
      cartas={revelacion.cartasPresentador}
      elegible={seleccion.miCasilla !== null}
      alElegir={seleccion.elegirObjetivo}
    />
    {!esMiTurno && revelacion.misCartas.length > 0 && (
      <FilaCartas
        titulo={instruccion(seleccion.miCasilla, revelacion.cartasPresentador.length)}
        cartas={revelacion.misCartas}
        color="blanco"
        elegible
        casillaElegida={seleccion.miCasilla}
        alElegir={seleccion.elegirMia}
      />
    )}
  </div>
);

export const PantallaRevelacion = () => {
  const { sala, jugadorId, esAnfitrion } = usarSala();
  const { partida } = sala;
  const { revelacion } = partida;
  const { ejecutar, error } = usarAccion();
  const seleccion = usarSeleccionLanzamiento(revelacion, ejecutar);
  const presentador = sala.jugadores.find((jugador) => jugador.id === revelacion.presentadorId);
  const { lanzamiento, ultimoResultado } = revelacion;

  const acciones = {
    votar: (acepta) => ejecutar(() => juego.votarCoincidencia(acepta)),
    desempatar: (acepta) => ejecutar(() => juego.desempatar(acepta)),
    cancelar: () => ejecutar(juego.cancelarLanzamiento),
    cerrarVotacion: () => ejecutar(juego.cerrarVotacion),
  };

  return (
    <>
      {ultimoResultado ? (
        <AnuncioImpacto texto={textoResultado(ultimoResultado)} clave={ultimoResultado.id} />
      ) : (
        <AnuncioImpacto texto="¡A REVELAR!" clave={`revelar-${partida.vuelta}`} />
      )}
      <PlantillaJuego
        cabecera={<CabeceraRevelacion partida={partida} presentador={presentador} esMiTurno={presentador?.id === jugadorId} />}
        centro={
          lanzamiento ? (
            <DueloCoincidencia
              lanzamiento={lanzamiento}
              jugadores={sala.jugadores}
              jugadorId={jugadorId}
              esAnfitrion={esAnfitrion}
              acciones={acciones}
              totalVotantes={sala.jugadores.filter((jugador) => jugador.conectado).length}
            />
          ) : (
            <Mesa revelacion={revelacion} esMiTurno={presentador?.id === jugadorId} seleccion={seleccion} />
          )
        }
        lateral={
          <EstadoJugadores
            titulo={lanzamiento ? 'Ya votaron' : 'Jugadores'}
            jugadores={sala.jugadores}
            terminados={lanzamiento?.votaron ?? []}
          />
        }
        acciones={
          <>
            <MensajeError mensaje={error} />
            {esAnfitrion && (
              <Boton variante="fucsia" disabled={Boolean(lanzamiento)} onClick={() => ejecutar(juego.siguientePresentador)}>
                Siguiente ▶
              </Boton>
            )}
          </>
        }
      />
    </>
  );
};
