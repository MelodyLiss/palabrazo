// Arma la versión de la sala que ve un jugador (sin tokens, sockets ni tableros ajenos).
import { vistaPartida } from '../tresEnMente/vistaPartida.js';

const vistaJugador = ({ id, apodo, color, avatar, conectado }) => ({ id, apodo, color, avatar, conectado });

export const vistaSala = (sala, jugadorId) => ({
  codigo: sala.codigo,
  fase: sala.fase,
  anfitrionId: sala.anfitrionId,
  configuracion: sala.configuracion,
  jugadores: sala.jugadores.map(vistaJugador),
  partida: sala.partida ? vistaPartida(sala.partida, jugadorId) : null,
});
