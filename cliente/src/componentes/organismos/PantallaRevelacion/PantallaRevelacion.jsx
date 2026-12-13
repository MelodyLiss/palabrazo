// Organismo: revelación. El anfitrión voltea una por una las cartas del jugador en turno; los
// demás muestran al tiro su carta si coincide (idéntica = automática, parecida = se vota).
import { PlantillaJuego } from '../../plantillas/PlantillaJuego/PlantillaJuego.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { AnuncioImpacto } from '../../moleculas/AnuncioImpacto/AnuncioImpacto.jsx';
import { CabeceraRevelacion } from '../CabeceraRevelacion/CabeceraRevelacion.jsx';
import { MesaRevelacion } from '../MesaRevelacion/MesaRevelacion.jsx';
import { PanelResponder } from '../PanelResponder/PanelResponder.jsx';
import { ControlesRevelacion } from '../ControlesRevelacion/ControlesRevelacion.jsx';
import { DueloCoincidencia } from '../DueloCoincidencia/DueloCoincidencia.jsx';
import { EstadoJugadores } from '../EstadoJugadores/EstadoJugadores.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import * as juego from '../../../servicios/accionesJuego.js';
import './PantallaRevelacion.css';

// Anuncio del último resultado (sigue aunque el anfitrión ya haya volteado otra carta).
const anuncioResultado = ({ ultimoResultado: resultado }) => {
  if (!resultado) return { clave: undefined, texto: '' };
  if (resultado.estrella) return { clave: resultado.id, texto: '¡WOW! ¡ESTRELLA!', variante: 'estrella' };
  return { clave: resultado.id, texto: resultado.aceptado ? '¡COINCIDEN!' : '¡NOPE!' };
};

const estadoLateral = (revelacion) => {
  if (revelacion.fase === 'respondiendo') return { titulo: 'Ya respondieron', terminados: revelacion.respondieron };
  if (revelacion.fase === 'votando') return { titulo: 'Ya votaron', terminados: revelacion.lanzamiento?.votaron ?? [] };
  return { titulo: 'Jugadores', terminados: [] };
};

export const PantallaRevelacion = () => {
  const { sala, jugadorId, esAnfitrion } = usarSala();
  const { partida } = sala;
  const { revelacion } = partida;
  const { ejecutar, error } = usarAccion();
  const buscarJugador = (id) => sala.jugadores.find((jugador) => jugador.id === id);
  const presentador = buscarJugador(revelacion.presentadorId);
  const esMiTurno = revelacion.presentadorId === jugadorId;
  const conectados = sala.jugadores.filter((jugador) => jugador.conectado).length;
  const resultado = anuncioResultado(revelacion);
  const lateral = estadoLateral(revelacion);

  const acciones = {
    voltear: () => ejecutar(juego.voltearCarta),
    responder: (casilla) => ejecutar(() => juego.responderCarta(casilla)),
    cerrarRespuestas: () => ejecutar(juego.cerrarRespuestas),
    siguienteJugador: () => ejecutar(juego.siguientePresentador),
    votar: (acepta) => ejecutar(() => juego.votarCoincidencia(acepta)),
    desempatar: (acepta) => ejecutar(() => juego.desempatar(acepta)),
    cerrarVotacion: () => ejecutar(juego.cerrarVotacion),
  };

  return (
    <>
      <AnuncioImpacto
        texto={revelacion.ronda === 1 ? '¡A REVELAR!' : `¡RONDA ${revelacion.ronda}!`}
        clave={`revelar-${partida.vuelta}-${revelacion.ronda}`}
      />
      <AnuncioImpacto texto={resultado.texto} clave={resultado.clave} variante={resultado.variante} />
      {revelacion.lanzamiento && (
        <DueloCoincidencia
          lanzamiento={revelacion.lanzamiento}
          buscarJugador={buscarJugador}
          jugadorId={jugadorId}
          esAnfitrion={esAnfitrion}
          acciones={acciones}
          totalVotantes={conectados}
        />
      )}
      <PlantillaJuego
        cabecera={<CabeceraRevelacion partida={partida} presentador={presentador} esMiTurno={esMiTurno} />}
        centro={
          <div className="pantalla-revelacion__centro">
            <MesaRevelacion revelacion={revelacion} presentador={presentador} buscarJugador={buscarJugador} />
            <PanelResponder
              revelacion={revelacion}
              esMiTurno={esMiTurno}
              totalResponden={Math.max(conectados - 1, 0)}
              alResponder={acciones.responder}
            />
          </div>
        }
        lateral={
          <EstadoJugadores
            titulo={lateral.titulo}
            jugadores={sala.jugadores}
            terminados={lateral.terminados}
            destacadoId={revelacion.presentadorId}
            avisoDestacado="Muestra sus cartas 🃏"
          />
        }
        acciones={
          <>
            <MensajeError mensaje={error} />
            <ControlesRevelacion revelacion={revelacion} esAnfitrion={esAnfitrion} acciones={acciones} />
          </>
        }
      />
    </>
  );
};
