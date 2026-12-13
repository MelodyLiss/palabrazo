// Avatar de cada jugador: lo elige en la sala de espera y no se puede repetir en la sala.
// Las imágenes viven en el cliente; aquí solo se guarda su identificador (nombre del archivo).
import { ErrorJuego } from '../ErrorJuego.js';
import { FASES } from './constantesSala.js';

const FORMATO_AVATAR = /^[a-z0-9_-]{1,40}$/;

const avatarOcupado = (sala, jugadorId, avatar) =>
  sala.jugadores.some((otro) => otro.id !== jugadorId && otro.avatar === avatar);

export const elegirAvatar = (sala, jugador, avatar) => {
  if (sala.fase !== FASES.espera) throw new ErrorJuego('El avatar se elige antes de comenzar');
  if (typeof avatar !== 'string' || !FORMATO_AVATAR.test(avatar)) throw new ErrorJuego('Ese avatar no existe');
  if (avatarOcupado(sala, jugador.id, avatar)) throw new ErrorJuego('Ese avatar ya lo tomó otro jugador');
  jugador.avatar = avatar;
};
