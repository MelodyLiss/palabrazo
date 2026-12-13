// Molécula: botón flotante para activar o silenciar los sonidos. Al activarlos suena un clic
// (eso además desbloquea el audio en el celular).
import { usarSilencio } from '../../../ganchos/usarSilencio.js';
import { reproducirSonido } from '../../../sonidos/reproducirSonido.js';
import './BotonSonido.css';

export const BotonSonido = () => {
  const { silenciado, alternar } = usarSilencio();
  const alTocar = () => {
    alternar();
    if (silenciado) setTimeout(() => reproducirSonido('listo'), 0);
  };

  return (
    <button
      type="button"
      className={`boton-sonido ${silenciado ? 'boton-sonido--silenciado' : ''}`}
      onClick={alTocar}
      aria-label={silenciado ? 'Activar sonidos' : 'Silenciar sonidos'}
      title={silenciado ? 'Activar sonidos' : 'Silenciar sonidos'}
    >
      {silenciado ? '🔇' : '🔊'}
    </button>
  );
};
