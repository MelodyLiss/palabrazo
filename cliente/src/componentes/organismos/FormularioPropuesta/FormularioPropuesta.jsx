// Organismo: el jugador escribe su consigna libre para la vuelta.
import { useState } from 'react';
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { CampoTexto } from '../../atomos/CampoTexto/CampoTexto.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { TarjetaConsigna } from '../../moleculas/TarjetaConsigna/TarjetaConsigna.jsx';

export const FormularioPropuesta = ({ miPropuesta, alProponer, error }) => {
  const [texto, setTexto] = useState(miPropuesta);

  const enviar = (evento) => {
    evento.preventDefault();
    alProponer(texto);
  };

  return (
    <form onSubmit={enviar}>
      <Caja como="div">
        <Titulo nivel={3} color="fucsia">Escribe una consigna</Titulo>
        <p>Ej.: "Cosas que hay en una cocina" o "Villanos de One Piece". Se sortearán 3 de todas.</p>
        <CampoTexto valor={texto} alCambiar={setTexto} placeholder="Tu consigna" maxLength={120} autoFocus />
        <MensajeError mensaje={error} />
        <Boton type="submit" variante="fucsia">{miPropuesta ? 'Cambiar' : 'Enviar'}</Boton>
        {miPropuesta && <TarjetaConsigna ronda="✔" texto={miPropuesta} color="amarillo" />}
      </Caja>
    </form>
  );
};
