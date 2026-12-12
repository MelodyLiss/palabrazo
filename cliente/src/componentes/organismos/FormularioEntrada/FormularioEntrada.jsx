// Organismo: formulario para crear sala o unirse con apodo + código.
import { useState } from 'react';
import { CampoTexto } from '../../atomos/CampoTexto/CampoTexto.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import './FormularioEntrada.css';

export const FormularioEntrada = ({ alCrear, alUnirse, error, codigoInicial = '', soloUnirse = false }) => {
  const [apodo, setApodo] = useState('');
  const [codigo, setCodigo] = useState(codigoInicial);

  const unirse = (evento) => {
    evento.preventDefault();
    alUnirse(codigo, apodo);
  };

  return (
    <form className="formulario-entrada" onSubmit={unirse}>
      <CampoTexto valor={apodo} alCambiar={setApodo} placeholder="Tu apodo" maxLength={16} autoFocus />
      {!soloUnirse && (
        <>
          <Boton variante="fucsia" type="button" onClick={() => alCrear(apodo)}>
            ¡Crear sala!
          </Boton>
          <div className="formulario-entrada__separador">o</div>
        </>
      )}
      <CampoTexto
        valor={codigo}
        alCambiar={(texto) => setCodigo(texto.toUpperCase())}
        placeholder="Código de sala"
        maxLength={5}
      />
      <MensajeError mensaje={error} />
      <Boton variante="celeste" type="submit">
        Unirme
      </Boton>
    </form>
  );
};
