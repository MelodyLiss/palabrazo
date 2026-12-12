// Molécula: campo numérico que confirma el valor al salir del campo o con Enter.
import { useEffect, useState } from 'react';
import { CampoTexto } from '../../atomos/CampoTexto/CampoTexto.jsx';

export const CampoNumero = ({ valor, alConfirmar, deshabilitado, ...resto }) => {
  const [borrador, setBorrador] = useState(String(valor));

  useEffect(() => setBorrador(String(valor)), [valor]);

  const confirmar = () => {
    if (borrador !== String(valor)) alConfirmar(Number(borrador));
  };

  return (
    <CampoTexto
      type="number"
      valor={borrador}
      alCambiar={setBorrador}
      onBlur={confirmar}
      onKeyDown={(evento) => evento.key === 'Enter' && confirmar()}
      disabled={deshabilitado}
      {...resto}
    />
  );
};
