// Molécula: votar si la coincidencia vale (✔) o no (✖). Resalta el voto elegido.
import { Boton } from '../../atomos/Boton/Boton.jsx';
import './BotonesVoto.css';

export const BotonesVoto = ({ miVoto, alVotar, textoSi = '✔ ¡Coinciden!', textoNo = '✖ No valen' }) => (
  <div className="botones-voto">
    <Boton variante={miVoto === true ? 'verde' : 'blanco'} onClick={() => alVotar(true)} aria-pressed={miVoto === true}>
      {textoSi}
    </Boton>
    <Boton variante={miVoto === false ? 'fucsia' : 'blanco'} onClick={() => alVotar(false)} aria-pressed={miVoto === false}>
      {textoNo}
    </Boton>
  </div>
);
