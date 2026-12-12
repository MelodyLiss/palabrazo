// Molécula: código de sala grande + botón para copiar el enlace de invitación.
import { useState } from 'react';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import './CodigoSala.css';

const enlaceDeSala = (codigo) => `${window.location.origin}/sala/${codigo}`;

export const CodigoSala = ({ codigo }) => {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    await navigator.clipboard?.writeText(enlaceDeSala(codigo));
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1500);
  };

  return (
    <div className="codigo-sala">
      <span className="codigo-sala__rotulo">Código</span>
      <strong className="codigo-sala__codigo">{codigo}</strong>
      <Boton variante="celeste" tamano="chico" onClick={copiar}>
        {copiado ? '¡Copiado!' : 'Copiar enlace'}
      </Boton>
    </div>
  );
};
