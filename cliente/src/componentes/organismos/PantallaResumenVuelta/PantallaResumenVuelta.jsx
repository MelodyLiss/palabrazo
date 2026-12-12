// Organismo: fin de la vuelta. Tableros de todos con su puntaje y el marcador acumulado.
import { PlantillaJuego } from '../../plantillas/PlantillaJuego/PlantillaJuego.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { AnuncioImpacto } from '../../moleculas/AnuncioImpacto/AnuncioImpacto.jsx';
import { TableroResultado } from '../TableroResultado/TableroResultado.jsx';
import { Marcador } from '../Marcador/Marcador.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import { siguienteVuelta } from '../../../servicios/accionesJuego.js';
import { ordenarMarcador } from '../../../utilidades/ordenarMarcador.js';
import './PantallaResumenVuelta.css';

// Mi tablero primero; solo jugadores que tienen tablero en esta vuelta.
const jugadoresConTablero = (jugadores, tableros, jugadorId) =>
  jugadores
    .filter((jugador) => tableros[jugador.id])
    .sort((a, b) => (b.id === jugadorId) - (a.id === jugadorId));

const totalesDe = (puntajes) => Object.fromEntries(Object.entries(puntajes).map(([id, detalle]) => [id, detalle.total]));

export const PantallaResumenVuelta = () => {
  const { sala, jugadorId, esAnfitrion } = usarSala();
  const { partida } = sala;
  const { resultados, valoresPuntaje } = partida;
  const { ejecutar, error } = usarAccion();
  const esUltima = partida.vuelta >= partida.totalVueltas;

  return (
    <>
      <AnuncioImpacto texto="¡FIN DE VUELTA!" clave={`resumen-${partida.vuelta}`} />
      <PlantillaJuego
        lateralPrimero
        cabecera={<Titulo nivel={2}>¡Fin de la vuelta {partida.vuelta}!</Titulo>}
        centro={
          <div className="pantalla-resumen-vuelta__tableros">
            {jugadoresConTablero(sala.jugadores, resultados.tableros, jugadorId).map((jugador) => (
              <TableroResultado
                key={jugador.id}
                jugador={jugador}
                tablero={resultados.tableros[jugador.id]}
                detalle={resultados.puntajes[jugador.id]}
                valores={valoresPuntaje}
                esMio={jugador.id === jugadorId}
              />
            ))}
          </div>
        }
        lateral={
          <Marcador
            titulo={`Marcador (vuelta ${partida.vuelta}/${partida.totalVueltas})`}
            filas={ordenarMarcador(sala.jugadores, resultados.marcador)}
            ganados={totalesDe(resultados.puntajes)}
          />
        }
        acciones={
          <>
            <MensajeError mensaje={error} />
            {esAnfitrion ? (
              <Boton variante="fucsia" onClick={() => ejecutar(siguienteVuelta)}>
                {esUltima ? 'Ver resultados finales' : 'Siguiente vuelta'}
              </Boton>
            ) : (
              <Titulo nivel={3}>Esperando al anfitrión…</Titulo>
            )}
          </>
        }
      />
    </>
  );
};
