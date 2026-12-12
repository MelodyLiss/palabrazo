// Crear o unirse a una sala y navegar a ella; sacude el formulario si falla.
import { useNavigate } from 'react-router-dom';
import { usarSala } from '../contexto/ContextoSala.jsx';
import { usarAccion } from './usarAccion.js';
import { animarSacudida } from '../animaciones/animarSacudida.js';

export const usarEntradaSala = () => {
  const { crear, unirse } = usarSala();
  const { ejecutar, error } = usarAccion();
  const navegar = useNavigate();

  const intentar = async (accion) => {
    const sala = await ejecutar(accion);
    if (sala) navegar(`/sala/${sala.codigo}`);
    else animarSacudida('.formulario-entrada');
  };

  return {
    error,
    alCrear: (apodo) => intentar(() => crear(apodo)),
    alUnirse: (codigo, apodo) => intentar(() => unirse(codigo, apodo)),
  };
};
