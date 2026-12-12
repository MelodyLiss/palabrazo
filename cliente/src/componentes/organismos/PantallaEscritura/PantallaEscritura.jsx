// Organismo: ronda en curso (consigna, tablero, listo, cerrar ronda).
import { PlantillaJuego } from '../../plantillas/PlantillaJuego/PlantillaJuego.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { AnuncioImpacto } from '../../moleculas/AnuncioImpacto/AnuncioImpacto.jsx';
import { BotonConfirmar } from '../../moleculas/BotonConfirmar/BotonConfirmar.jsx';
import { CabeceraRonda } from '../CabeceraRonda/CabeceraRonda.jsx';
import { TableroTresEnMente } from '../TableroTresEnMente/TableroTresEnMente.jsx';
import { EstadoJugadores } from '../EstadoJugadores/EstadoJugadores.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import { usarBorradorRonda } from '../../../ganchos/usarBorradorRonda.js';
import { usarCuentaRegresiva } from '../../../ganchos/usarCuentaRegresiva.js';
import { marcarListo, cerrarRonda } from '../../../servicios/accionesJuego.js';

export const PantallaEscritura = () => {
  const { sala, jugadorId, esAnfitrion } = usarSala();
  const { partida } = sala;
  const claveRonda = `${partida.vuelta}-${partida.ronda}`;
  const segundos = usarCuentaRegresiva(partida.restanteMs, claveRonda);
  const { borradores, escribir, vaciarPendientes, error: errorEscritura } = usarBorradorRonda(partida.misBorradores, claveRonda);
  const { ejecutar, error } = usarAccion();
  const estoyListo = partida.listos.includes(jugadorId);

  const alternarListo = () =>
    ejecutar(async () => {
      await vaciarPendientes();
      await marcarListo(!estoyListo);
    });

  return (
    <>
      <AnuncioImpacto texto={`¡Ronda ${partida.ronda}!`} clave={claveRonda} />
      <PlantillaJuego
        cabecera={<CabeceraRonda partida={partida} segundos={segundos} />}
        centro={
          <TableroTresEnMente
            tablero={partida.miTablero}
            borradores={borradores}
            alEscribir={escribir}
            bloqueado={estoyListo}
            ronda={partida.ronda}
          />
        }
        lateral={
          <EstadoJugadores titulo="Jugadores" jugadores={sala.jugadores} terminados={partida.listos} progreso={partida.progreso} />
        }
        acciones={
          <>
            <MensajeError mensaje={error || errorEscritura} />
            <Boton variante={estoyListo ? 'blanco' : 'verde'} onClick={alternarListo}>
              {estoyListo ? 'Seguir editando' : '¡Listo!'}
            </Boton>
            {esAnfitrion && (
              <BotonConfirmar alConfirmar={() => ejecutar(cerrarRonda)}>Cerrar ronda</BotonConfirmar>
            )}
          </>
        }
      />
    </>
  );
};
