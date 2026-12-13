// Organismo: jugadores de la sala con contador de cupos.
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Etiqueta } from '../../atomos/Etiqueta/Etiqueta.jsx';
import { TarjetaJugador } from '../../moleculas/TarjetaJugador/TarjetaJugador.jsx';
import './ListaJugadores.css';

const MINIMO = 3;
const MAXIMO = 10;

export const ListaJugadores = ({ jugadores, anfitrionId, jugadorId, alCambiarAvatar }) => (
  <Caja className="lista-jugadores">
    <div className="lista-jugadores__cabecera">
      <Titulo nivel={3}>Jugadores</Titulo>
      <Etiqueta color={jugadores.length >= MINIMO ? 'verde' : 'naranja'}>
        {jugadores.length}/{MAXIMO}
      </Etiqueta>
    </div>
    <ul className="lista-jugadores__lista">
      {jugadores.map((jugador) => (
        <TarjetaJugador
          key={jugador.id}
          jugador={jugador}
          esAnfitrion={jugador.id === anfitrionId}
          esYo={jugador.id === jugadorId}
          alTocarAvatar={jugador.id === jugadorId ? alCambiarAvatar : undefined}
        />
      ))}
    </ul>
    {jugadores.length < MINIMO && (
      <p className="lista-jugadores__aviso">Faltan {MINIMO - jugadores.length} jugador(es) para empezar</p>
    )}
  </Caja>
);
