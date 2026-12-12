// Organismo: botones del anfitrión según el momento (voltear, cerrar respuestas, siguiente jugador).
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { BotonConfirmar } from '../../moleculas/BotonConfirmar/BotonConfirmar.jsx';

export const ControlesRevelacion = ({ revelacion, esAnfitrion, acciones }) => {
  const { fase, quedanPorVoltear } = revelacion;
  if (!esAnfitrion) {
    return fase === 'esperando' ? <Titulo nivel={3}>El anfitrión da vuelta la siguiente carta…</Titulo> : null;
  }
  if (fase === 'respondiendo') {
    return <BotonConfirmar variante="blanco" alConfirmar={acciones.cerrarRespuestas}>No esperar más</BotonConfirmar>;
  }
  if (fase !== 'esperando') return null;
  return quedanPorVoltear ? (
    <Boton variante="fucsia" onClick={acciones.voltear}>Voltear carta 🃏</Boton>
  ) : (
    <Boton variante="fucsia" onClick={acciones.siguienteJugador}>Siguiente jugador ▶</Boton>
  );
};
