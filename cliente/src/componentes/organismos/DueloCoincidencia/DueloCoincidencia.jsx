// Organismo: votación de una respuesta parecida (no idéntica). Se abre encima de la mesa.
// Votan todos; en empate decide un jugador al azar entre los no involucrados.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { CartaRespuesta } from '../../moleculas/CartaRespuesta/CartaRespuesta.jsx';
import { FormaExplosion } from '../../atomos/FormaExplosion/FormaExplosion.jsx';
import { BotonesVoto } from '../../moleculas/BotonesVoto/BotonesVoto.jsx';
import { animarChoque } from '../../../animaciones/animarChoque.js';
import './DueloCoincidencia.css';

const Lado = ({ jugador, carta }) => (
  <div className="duelo-coincidencia__lado">
    <span className={`duelo-coincidencia__nombre fondo-${jugador?.color}`}>{jugador?.apodo}</span>
    <CartaRespuesta texto={carta.texto} color="blanco" />
  </div>
);

const ZonaVoto = ({ lanzamiento, jugadorId, nombreDesempate, alVotar, alDesempatar }) => {
  if (!lanzamiento.desempateId) return <BotonesVoto miVoto={lanzamiento.miVoto} alVotar={alVotar} />;
  if (lanzamiento.desempateId === jugadorId) {
    return (
      <>
        <Titulo nivel={3} color="fucsia">¡Empate! Tú decides</Titulo>
        <BotonesVoto miVoto={null} alVotar={alDesempatar} />
      </>
    );
  }
  return <Titulo nivel={3} color="fucsia">¡Empate! Decide {nombreDesempate}…</Titulo>;
};

export const DueloCoincidencia = ({ lanzamiento, buscarJugador, jugadorId, esAnfitrion, acciones, totalVotantes }) => {
  const escenario = useRef(null);
  useGSAP(() => animarChoque(escenario.current), { dependencies: [lanzamiento.id], scope: escenario });

  return (
    <div className="duelo-coincidencia__fondo" role="dialog" aria-label="Votación">
      <div ref={escenario} className="duelo-coincidencia">
        <div className="duelo-coincidencia__escenario">
          <Lado jugador={buscarJugador(lanzamiento.presentadorId)} carta={lanzamiento.cartaPresentador} />
          <span className="duelo-coincidencia__vs"><FormaExplosion color="fucsia" />VS</span>
          <Lado jugador={buscarJugador(lanzamiento.jugadorId)} carta={lanzamiento.cartaJugador} />
        </div>
        <Titulo nivel={3}>No son iguales… ¿valen como la misma respuesta?</Titulo>
        <ZonaVoto
          lanzamiento={lanzamiento}
          jugadorId={jugadorId}
          nombreDesempate={buscarJugador(lanzamiento.desempateId)?.apodo}
          alVotar={acciones.votar}
          alDesempatar={acciones.desempatar}
        />
        {!lanzamiento.desempateId && (
          <span className="duelo-coincidencia__conteo">{lanzamiento.votaron.length}/{totalVotantes} votaron</span>
        )}
        {esAnfitrion && !lanzamiento.desempateId && (
          <Boton variante="naranja" tamano="chico" onClick={acciones.cerrarVotacion}>Cerrar votación</Boton>
        )}
      </div>
    </div>
  );
};
