// Eventos de sala: crear, unirse, reconectar, configurar, elegir avatar, iniciar, salir y desconexión.
import { borrarSala } from '../juego/salas/almacenSalas.js';
import { vistaSala } from '../juego/salas/vistaSala.js';
import { MINUTOS_LIMPIEZA_SALA_VACIA, SEGUNDOS_GRACIA_DESCONEXION } from '../juego/salas/constantesSala.js';
import * as acciones from '../juego/salas/accionesSala.js';
import { elegirAvatar } from '../juego/salas/avatares.js';
import { manejarEvento } from './manejarEvento.js';
import { difundirSala } from './difundirSala.js';
import { vincularSocket, desvincularSocket, buscarContexto, exigirContexto } from './contextoSocket.js';
import { avanzarSiCorresponde, programarTemporizador } from './flujoJuego.js';

const programarLimpieza = (sala) => () =>
  setTimeout(() => {
    clearTimeout(sala.temporizadorRonda);
    borrarSala(sala.codigo);
  }, MINUTOS_LIMPIEZA_SALA_VACIA * 60 * 1000);

export const registrarEventosSala = (io, socket) => {
  const entrar = ({ sala, jugador }) => {
    vincularSocket(socket, sala);
    difundirSala(io, sala);
    return { sala: vistaSala(sala, jugador.id), jugadorId: jugador.id, token: jugador.token };
  };

  socket.on('sala:crear', manejarEvento(({ apodo }) => entrar(acciones.crearSala(apodo, socket.id))));

  socket.on('sala:unirse', manejarEvento(({ codigo, apodo }) => entrar(acciones.unirseASala(codigo, apodo, socket.id))));

  socket.on('sala:reconectar', manejarEvento(({ codigo, token }) => entrar(acciones.reconectarJugador(codigo, token, socket.id))));

  socket.on('sala:configurar', manejarEvento(({ cambios }) => {
    const { sala, jugador } = exigirContexto(socket);
    acciones.configurarPartida(sala, jugador, cambios);
    difundirSala(io, sala);
  }));

  socket.on('sala:elegirAvatar', manejarEvento(({ avatar }) => {
    const { sala, jugador } = exigirContexto(socket);
    elegirAvatar(sala, jugador, avatar);
    difundirSala(io, sala);
  }));

  socket.on('sala:iniciar', manejarEvento(async () => {
    const { sala, jugador } = exigirContexto(socket);
    await acciones.iniciarPartida(sala, jugador);
    programarTemporizador(io, sala);
    difundirSala(io, sala);
  }));

  socket.on('sala:salir', manejarEvento(async () => {
    const { sala, jugador } = exigirContexto(socket);
    acciones.salirDeSala(sala, jugador);
    desvincularSocket(socket);
    await avanzarSiCorresponde(io, sala);
  }));

  socket.on('disconnect', () => {
    const contexto = buscarContexto(socket);
    if (!contexto) return;
    const { sala, jugador } = contexto;
    acciones.marcarDesconectado(sala, jugador, programarLimpieza(sala));
    difundirSala(io, sala);
    // Si no vuelve dentro del tiempo de gracia, la partida sigue sin esperarlo.
    setTimeout(() => {
      if (!jugador.conectado) avanzarSiCorresponde(io, sala).catch((error) => console.error('💥', error));
    }, SEGUNDOS_GRACIA_DESCONEXION * 1000 + 100);
  });
};
