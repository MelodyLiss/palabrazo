// Organismo: ventana para elegir avatar. Los que tienen otros jugadores aparecen ocupados.
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { OpcionAvatar } from '../../moleculas/OpcionAvatar/OpcionAvatar.jsx';
import { AVATARES } from '../../../datos/catalogoAvatares.js';
import './SelectorAvatar.css';

const buscarDueno = (jugadores, miId, avatarId) =>
  jugadores.find((jugador) => jugador.id !== miId && jugador.avatar === avatarId)?.apodo;

export const SelectorAvatar = ({ jugadores, jugadorId, error, alElegir, alCerrar }) => {
  const miAvatar = jugadores.find((jugador) => jugador.id === jugadorId)?.avatar;
  return (
    <div className="selector-avatar__fondo" role="dialog" aria-modal="true" aria-label="Elige tu avatar" onClick={alCerrar}>
      <div className="selector-avatar" onClick={(evento) => evento.stopPropagation()}>
        <Titulo nivel={2}>Elige tu avatar</Titulo>
        <div className="selector-avatar__grilla">
          {AVATARES.map((avatar) => (
            <OpcionAvatar
              key={avatar.id}
              avatar={avatar}
              elegido={avatar.id === miAvatar}
              dueno={buscarDueno(jugadores, jugadorId, avatar.id)}
              alElegir={alElegir}
            />
          ))}
        </div>
        <MensajeError mensaje={error} />
        <Boton variante="fucsia" onClick={alCerrar}>¡Listo!</Boton>
      </div>
    </div>
  );
};
