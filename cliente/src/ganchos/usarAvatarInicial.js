// Al entrar a la sala sin avatar, toma uno libre al azar (si hay imágenes y quedan libres).
// Si otro jugador lo tomó justo antes, el servidor lo rechaza y se reintenta con la sala nueva.
import { useEffect } from 'react';
import { avataresLibres, hayAvatares } from '../datos/catalogoAvatares.js';
import { elegirAvatar } from '../servicios/accionesSala.js';

const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)];

export const usarAvatarInicial = (sala, jugadorId) => {
  const yo = sala.jugadores.find((jugador) => jugador.id === jugadorId);
  const libres = hayAvatares && yo && !yo.avatar && sala.fase === 'espera' ? avataresLibres(sala.jugadores, jugadorId) : [];

  useEffect(() => {
    if (libres.length) elegirAvatar(alAzar(libres).id).catch(() => {});
  }, [libres.length, sala]);
};
