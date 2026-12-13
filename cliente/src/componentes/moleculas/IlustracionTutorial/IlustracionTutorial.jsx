// Molécula: dibujo de cada paso del tutorial, armado con las mismas piezas del juego.
import { Avatar } from '../../atomos/Avatar/Avatar.jsx';
import { TarjetaConsigna } from '../TarjetaConsigna/TarjetaConsigna.jsx';
import { CartaVolteable } from '../CartaVolteable/CartaVolteable.jsx';
import { RespuestaJugador } from '../RespuestaJugador/RespuestaJugador.jsx';
import { TableroTresEnMente } from '../../organismos/TableroTresEnMente/TableroTresEnMente.jsx';
import { usarAlternar } from '../../../ganchos/usarAlternar.js';
import { TABLERO_RONDA_1, TABLERO_LLENO, TABLERO_PUNTAJE, LINEA_PUNTAJE } from './tablerosEjemplo.js';
import './IlustracionTutorial.css';

const JUGADORES = [
  { apodo: 'Ana', color: 'amarillo' },
  { apodo: 'Beto', color: 'fucsia' },
  { apodo: 'Caro', color: 'celeste' },
  { apodo: 'Dani', color: 'verde' },
];

const Tablero = ({ tablero, enRaya }) => <TableroTresEnMente tablero={tablero} bloqueado chico enRaya={enRaya} />;

const Jugadores = () => (
  <div className="ilustracion-tutorial__fila">
    {JUGADORES.map((jugador) => <Avatar key={jugador.apodo} {...jugador} />)}
    <span className="ilustracion-tutorial__globo">🧠 = 🧠</span>
  </div>
);

const Voltear = () => {
  const volteada = usarAlternar(1600);
  return (
    <div className="ilustracion-tutorial__fila">
      <CartaVolteable volteada texto="manzana" color="fucsia" />
      <CartaVolteable volteada={volteada} texto="frutilla" actual={volteada} color="fucsia" />
      <CartaVolteable volteada={false} color="fucsia" />
    </div>
  );
};

const Coincidir = () => (
  <div className="ilustracion-tutorial__fila">
    <CartaVolteable volteada texto="gato" actual color="amarillo" />
    <div className="ilustracion-tutorial__respuestas">
      <RespuestaJugador jugador={JUGADORES[1]} texto="Gato" estado="coincide" />
      <RespuestaJugador jugador={JUGADORES[2]} texto="gatito" estado="porVotar" />
    </div>
  </div>
);

const Ganador = () => (
  <div className="ilustracion-tutorial__fila">
    <span className="ilustracion-tutorial__trofeo" aria-hidden="true">🏆</span>
    <Avatar {...JUGADORES[2]} />
    <span className="ilustracion-tutorial__globo">¡Gana Caro!</span>
  </div>
);

const ILUSTRACIONES = {
  jugadores: Jugadores,
  consigna: () => <TarjetaConsigna ronda={1} texto="Frutas de color rojo" color="amarillo" />,
  escribir: () => <Tablero tablero={TABLERO_RONDA_1} />,
  tableroLleno: () => <Tablero tablero={TABLERO_LLENO} />,
  voltear: Voltear,
  coincidir: Coincidir,
  puntaje: () => <Tablero tablero={TABLERO_PUNTAJE} enRaya={LINEA_PUNTAJE} />,
  ganador: Ganador,
};

export const IlustracionTutorial = ({ clave }) => {
  const Dibujo = ILUSTRACIONES[clave];
  return <div className="ilustracion-tutorial">{Dibujo && <Dibujo />}</div>;
};
