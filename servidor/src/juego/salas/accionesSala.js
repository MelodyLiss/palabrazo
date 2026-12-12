// Acciones de alto nivel sobre salas: crear, unirse, reconectar, configurar, salir, iniciar.
import { ErrorJuego } from '../ErrorJuego.js';
import { FASES, MINIMO_JUGADORES } from './constantesSala.js';
import { generarCodigoUnico } from './generarCodigo.js';
import { CONFIGURACION_POR_DEFECTO, normalizarConfiguracion } from './configuracionPartida.js';
import { existeSala, guardarSala, obtenerSala, borrarSala } from './almacenSalas.js';
import * as jugadores from './jugadores.js';
import { crearPartidaDeSala } from '../tresEnMente/accionesPartida.js';

const exigirSala = (codigo) => {
  const sala = obtenerSala(codigo);
  if (!sala) throw new ErrorJuego('No existe una sala con ese código');
  return sala;
};

export const exigirAnfitrion = (sala, jugador) => {
  if (sala.anfitrionId !== jugador?.id) throw new ErrorJuego('Solo el anfitrión puede hacer esto');
};

const agregarJugador = (sala, apodoCrudo, socketId) => {
  const apodo = jugadores.limpiarApodo(apodoCrudo);
  jugadores.validarNuevoJugador(sala, apodo);
  const jugador = jugadores.crearJugador(sala, apodo, socketId);
  sala.jugadores.push(jugador);
  return jugador;
};

export const crearSala = (apodo, socketId) => {
  const sala = {
    codigo: generarCodigoUnico(existeSala),
    fase: FASES.espera,
    anfitrionId: null,
    configuracion: { ...CONFIGURACION_POR_DEFECTO },
    jugadores: [],
    temporizadorLimpieza: null,
  };
  const jugador = agregarJugador(sala, apodo, socketId);
  sala.anfitrionId = jugador.id;
  guardarSala(sala);
  return { sala, jugador };
};

export const unirseASala = (codigo, apodo, socketId) => {
  const sala = exigirSala(codigo);
  return { sala, jugador: agregarJugador(sala, apodo, socketId) };
};

export const reconectarJugador = (codigo, token, socketId) => {
  const sala = exigirSala(codigo);
  const jugador = jugadores.buscarPorToken(sala, token);
  if (!jugador) throw new ErrorJuego('No encontramos tu lugar en esa sala');
  Object.assign(jugador, { socketId, conectado: true });
  clearTimeout(sala.temporizadorLimpieza);
  return { sala, jugador };
};

export const configurarPartida = (sala, jugador, cambios) => {
  exigirAnfitrion(sala, jugador);
  if (sala.fase !== FASES.espera) throw new ErrorJuego('La partida ya comenzó');
  sala.configuracion = normalizarConfiguracion(cambios, sala.configuracion);
};

export const salirDeSala = (sala, jugador) => {
  jugadores.quitarJugador(sala, jugador.id);
  jugadores.reasignarAnfitrion(sala);
  if (sala.jugadores.length > 0) return;
  clearTimeout(sala.temporizadorRonda);
  borrarSala(sala.codigo);
};

export const marcarDesconectado = (sala, jugador, alVaciarse) => {
  jugador.conectado = false;
  jugador.desconectadoEn = Date.now();
  if (!jugadores.hayConectados(sala)) sala.temporizadorLimpieza = alVaciarse();
};

const validarInicio = (sala) => {
  if (sala.jugadores.length < MINIMO_JUGADORES) throw new ErrorJuego(`Se necesitan al menos ${MINIMO_JUGADORES} jugadores`);
  const { origenConsignas, mazoIds } = sala.configuracion;
  if (origenConsignas === 'banco' && mazoIds.length === 0) throw new ErrorJuego('Elige al menos un mazo');
};

export const iniciarPartida = async (sala, jugador) => {
  exigirAnfitrion(sala, jugador);
  if (sala.fase !== FASES.espera) throw new ErrorJuego('La partida ya comenzó');
  validarInicio(sala);
  if (sala.iniciando) return;
  sala.iniciando = true; // evita dos inicios si llegan clics dobles
  try {
    sala.partida = await crearPartidaDeSala(sala);
    sala.fase = FASES.juego;
  } finally {
    sala.iniciando = false;
  }
};
