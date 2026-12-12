// Molécula: campo + botón en una línea; se limpia al enviar.
import { useState } from 'react';
import { CampoTexto } from '../../atomos/CampoTexto/CampoTexto.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import './FormularioEnLinea.css';

export const FormularioEnLinea = ({ placeholder, textoBoton = 'Agregar', alEnviar, maxLength = 255 }) => {
  const [texto, setTexto] = useState('');

  const enviar = async (evento) => {
    evento.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return;
    await alEnviar(limpio);
    setTexto('');
  };

  return (
    <form className="formulario-en-linea" onSubmit={enviar}>
      <CampoTexto valor={texto} alCambiar={setTexto} placeholder={placeholder} maxLength={maxLength} />
      <Boton type="submit" variante="verde" tamano="chico">
        {textoBoton}
      </Boton>
    </form>
  );
};
