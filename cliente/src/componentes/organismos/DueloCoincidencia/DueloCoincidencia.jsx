// Organismo: "duelo" entre dos respuestas. Todos votan; en empate decide un jugador al azar.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { CartaRespuesta } from '../../moleculas/CartaRespuesta/CartaRespuesta.jsx';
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

export const DueloCoincidencia = ({ lanzamiento, jugadores, jugadorId, esAnfitrion, acciones, totalVotantes }) => {
  const escenario = useRef(null);
  const buscar = (id) => jugadores.find((jugador) => jugador.id === id);
  const puedeCancelar = esAnfitrion || lanzamiento.lanzadorId === jugadorId;

  useGSAP(() => animarChoque(escenario.current), { dependencies: [lanzamiento.id], scope: escenario });

  return (
    <div ref={escenario} className="duelo-coincidencia">
      <div className="duelo-coincidencia__escenario">
        <Lado jugador={buscar(lanzamiento.presentadorId)} carta={lanzamiento.cartaPresentador} />
        <span className="duelo-coincidencia__vs">VS</span>
        <Lado jugador={buscar(lanzamiento.lanzadorId)} carta={lanzamiento.cartaLanzador} />
      </div>
      <Titulo nivel={3}>¿Valen como la misma respuesta?</Titulo>
      <ZonaVoto
        lanzamiento={lanzamiento}
        jugadorId={jugadorId}
        nombreDesempate={buscar(lanzamiento.desempateId)?.apodo}
        alVotar={acciones.votar}
        alDesempatar={acciones.desempatar}
      />
      {!lanzamiento.desempateId && (
        <span className="duelo-coincidencia__conteo">{lanzamiento.votaron.length}/{totalVotantes} votaron</span>
      )}
      <div className="duelo-coincidencia__control">
        {puedeCancelar && <Boton variante="blanco" tamano="chico" onClick={acciones.cancelar}>Cancelar</Boton>}
        {esAnfitrion && !lanzamiento.desempateId && (
          <Boton variante="naranja" tamano="chico" onClick={acciones.cerrarVotacion}>Cerrar votación</Boton>
        )}
      </div>
    </div>
  );
};
