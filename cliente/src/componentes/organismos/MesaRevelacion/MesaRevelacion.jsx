// Organismo: cartas del jugador en turno (boca abajo hasta que el anfitrión las voltea) y,
// bajo la carta volteada, las cartas que los demás mostraron para ella.
import { CartaVolteable } from '../../moleculas/CartaVolteable/CartaVolteable.jsx';
import { RespuestaJugador, estadoRespuesta } from '../../moleculas/RespuestaJugador/RespuestaJugador.jsx';
import './MesaRevelacion.css';

// Resueltas primero (en el orden en que llegaron) y luego las que esperan votación.
const respuestasDeCarta = ({ resultados, porVotar }) => [
  ...resultados.map((resultado) => ({ ...resultado, estado: estadoRespuesta(resultado) })),
  ...porVotar.map((pendiente) => ({ ...pendiente, estado: 'porVotar' })),
];

export const MesaRevelacion = ({ revelacion, presentador, buscarJugador }) => {
  const cartaActual = revelacion.cartas[revelacion.indiceActual];
  const respuestas = respuestasDeCarta(revelacion);

  return (
    <div className="mesa-revelacion">
      <div className="mesa-revelacion__cartas">
        {revelacion.cartas.map((carta, indice) => (
          <CartaVolteable key={carta.casilla} {...carta} actual={indice === revelacion.indiceActual} color={presentador?.color} />
        ))}
      </div>
      {cartaActual && (
        <section className="mesa-revelacion__respuestas" aria-live="polite">
          <h3 className="mesa-revelacion__titulo">
            {respuestas.length ? `Coincidencias con «${cartaActual.texto}»` : `¿Alguien más puso «${cartaActual.texto}»?`}
          </h3>
          <div className="mesa-revelacion__lista">
            {respuestas.map((respuesta) => (
              <RespuestaJugador
                key={respuesta.jugadorId}
                jugador={buscarJugador(respuesta.jugadorId)}
                texto={respuesta.texto}
                estado={respuesta.estado}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
