// Organismo: cada jugador escribe su consigna antes de la vuelta (modo "jugadores").
import { PlantillaJuego } from '../../plantillas/PlantillaJuego/PlantillaJuego.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { IndicadorRonda } from '../../moleculas/IndicadorRonda/IndicadorRonda.jsx';
import { AnuncioImpacto } from '../../moleculas/AnuncioImpacto/AnuncioImpacto.jsx';
import { FormularioPropuesta } from '../FormularioPropuesta/FormularioPropuesta.jsx';
import { EstadoJugadores } from '../EstadoJugadores/EstadoJugadores.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import { proponerConsigna, cerrarPropuestas } from '../../../servicios/accionesJuego.js';

export const PantallaPropuestas = () => {
  const { sala, esAnfitrion } = usarSala();
  const { partida } = sala;
  const { ejecutar, error } = usarAccion();

  return (
    <>
      <AnuncioImpacto texto={`¡Vuelta ${partida.vuelta}!`} clave={`propuestas-${partida.vuelta}`} />
      <PlantillaJuego
        cabecera={<IndicadorRonda vuelta={partida.vuelta} totalVueltas={partida.totalVueltas} ronda={0} />}
        centro={
          <FormularioPropuesta
            miPropuesta={partida.miPropuesta}
            error={error}
            alProponer={(texto) => ejecutar(() => proponerConsigna(texto))}
          />
        }
        lateral={<EstadoJugadores titulo="¿Quién escribió?" jugadores={sala.jugadores} terminados={partida.propusieron} />}
        acciones={
          esAnfitrion && (
            <Boton variante="fucsia" onClick={() => ejecutar(cerrarPropuestas)}>
              Sortear y empezar
            </Boton>
          )
        }
      />
    </>
  );
};
