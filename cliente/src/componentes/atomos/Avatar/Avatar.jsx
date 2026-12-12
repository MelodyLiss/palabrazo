// Átomo: círculo con la inicial del jugador en su color.
import './Avatar.css';

export const Avatar = ({ apodo = '?', color = 'amarillo' }) => (
  <span className={`avatar fondo-${color}`} aria-hidden="true">
    {apodo.charAt(0).toUpperCase()}
  </span>
);
