// Guarda en el navegador el código de sala y el token para poder reconectar.
const CLAVE = 'palabrazo-sesion-juego';

export const guardarSesionJuego = (codigo, token) => localStorage.setItem(CLAVE, JSON.stringify({ codigo, token }));

export const leerSesionJuego = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? null;
  } catch {
    return null;
  }
};

export const borrarSesionJuego = () => localStorage.removeItem(CLAVE);
