// Guarda el token de administrador en el navegador.
import { useState } from 'react';
import { iniciarSesionAdmin } from '../servicios/apiAdmin.js';

const CLAVE_ALMACEN = 'palabrazo-token-admin';

export const usarSesionAdmin = () => {
  const [token, setToken] = useState(() => localStorage.getItem(CLAVE_ALMACEN));

  const entrar = async (usuario, clave) => {
    const { token: nuevo } = await iniciarSesionAdmin(usuario, clave);
    localStorage.setItem(CLAVE_ALMACEN, nuevo);
    setToken(nuevo);
  };

  const salir = () => {
    localStorage.removeItem(CLAVE_ALMACEN);
    setToken(null);
  };

  return { token, entrar, salir };
};
