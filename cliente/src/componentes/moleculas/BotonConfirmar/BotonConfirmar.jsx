// Molécula: botón de doble toque para acciones delicadas. El primer toque pide confirmar
// (se sacude) y, si no se confirma en unos segundos, vuelve a su estado normal.
import { useEffect, useState } from 'react';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { animarSacudida } from '../../../animaciones/animarSacudida.js';

const SEGUNDOS_PARA_CONFIRMAR = 3;

export const BotonConfirmar = ({ children, textoConfirmar = '¿Seguro? Toca otra vez', alConfirmar, variante = 'fucsia', ...resto }) => {
  const [pidiendo, setPidiendo] = useState(false);

  useEffect(() => {
    if (!pidiendo) return undefined;
    const temporizador = setTimeout(() => setPidiendo(false), SEGUNDOS_PARA_CONFIRMAR * 1000);
    return () => clearTimeout(temporizador);
  }, [pidiendo]);

  const manejarClic = (evento) => {
    if (pidiendo) {
      setPidiendo(false);
      return alConfirmar();
    }
    setPidiendo(true);
    animarSacudida(evento.currentTarget);
  };

  return (
    <Boton variante={pidiendo ? 'naranja' : variante} onClick={manejarClic} {...resto}>
      {pidiendo ? textoConfirmar : children}
    </Boton>
  );
};
