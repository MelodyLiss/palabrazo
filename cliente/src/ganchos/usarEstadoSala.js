// Estado de la sala sincronizado con el servidor y acciones del jugador.
import { useCallback, useEffect, useState } from 'react';
import { socket, emitir } from '../servicios/conexionSocket.js';
import { guardarSesionJuego, leerSesionJuego, borrarSesionJuego } from '../servicios/sesionJuego.js';

export const usarEstadoSala = () => {
  const [sala, setSala] = useState(null);
  const [jugadorId, setJugadorId] = useState(null);
  const [conectado, setConectado] = useState(socket.connected);
  const [reconectando, setReconectando] = useState(() => Boolean(leerSesionJuego()));

  const entrarConRespuesta = ({ sala: nuevaSala, jugadorId: id, token }) => {
    guardarSesionJuego(nuevaSala.codigo, token);
    setSala(nuevaSala);
    setJugadorId(id);
    return nuevaSala;
  };

  const reconectar = useCallback(async () => {
    const sesion = leerSesionJuego();
    if (!sesion) return null;
    try {
      return entrarConRespuesta(await emitir('sala:reconectar', sesion));
    } catch {
      borrarSesionJuego();
      return null;
    } finally {
      setReconectando(false);
    }
  }, []);

  useEffect(() => {
    const alConectar = () => {
      setConectado(true);
      reconectar();
    };
    const alDesconectar = () => setConectado(false);
    socket.on('connect', alConectar);
    socket.on('disconnect', alDesconectar);
    socket.on('sala:estado', setSala);
    if (socket.connected) reconectar();
    return () => {
      socket.off('connect', alConectar);
      socket.off('disconnect', alDesconectar);
      socket.off('sala:estado', setSala);
    };
  }, [reconectar]);

  const crear = async (apodo) => entrarConRespuesta(await emitir('sala:crear', { apodo }));
  const unirse = async (codigo, apodo) => entrarConRespuesta(await emitir('sala:unirse', { codigo, apodo }));
  const configurar = (cambios) => emitir('sala:configurar', { cambios });
  const iniciar = () => emitir('sala:iniciar');

  const salir = async () => {
    await emitir('sala:salir').catch(() => {});
    borrarSesionJuego();
    setSala(null);
    setJugadorId(null);
  };

  const esAnfitrion = Boolean(sala && sala.anfitrionId === jugadorId);

  return { sala, jugadorId, esAnfitrion, conectado, reconectando, crear, unirse, reconectar, configurar, iniciar, salir };
};
