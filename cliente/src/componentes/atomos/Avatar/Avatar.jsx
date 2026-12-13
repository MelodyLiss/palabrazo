// Átomo: avatar del jugador. Si eligió una imagen se muestra en un círculo con el borde de su
// color; si no (o si la imagen ya no existe), su inicial sobre su color.
import { buscarAvatar } from '../../../datos/catalogoAvatares.js';
import './Avatar.css';

export const Avatar = ({ apodo = '?', color = 'amarillo', avatar, tamano = 'normal' }) => {
  const imagen = buscarAvatar(avatar);
  return (
    <span className={`avatar avatar--${tamano} fondo-${color} ${imagen ? 'avatar--imagen' : ''}`} aria-hidden="true">
      {imagen ? <img className="avatar__imagen" src={imagen.url} alt="" draggable="false" /> : apodo.charAt(0).toUpperCase()}
    </span>
  );
};
