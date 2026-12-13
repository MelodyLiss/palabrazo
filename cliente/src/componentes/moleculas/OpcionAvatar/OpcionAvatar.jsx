// Molécula: un avatar para elegir. Marcado si es el mío; apagado con el apodo de quien lo tiene.
import './OpcionAvatar.css';

export const OpcionAvatar = ({ avatar, elegido, dueno, alElegir }) => (
  <button
    type="button"
    className={`opcion-avatar ${elegido ? 'opcion-avatar--elegido' : ''} ${dueno ? 'opcion-avatar--ocupado' : ''}`}
    disabled={Boolean(dueno) || elegido}
    aria-label={dueno ? `${avatar.id} (de ${dueno})` : avatar.id}
    onClick={() => alElegir(avatar.id)}
  >
    <img className="opcion-avatar__imagen" src={avatar.url} alt="" draggable="false" />
    {dueno && <span className="opcion-avatar__dueno">{dueno}</span>}
  </button>
);
