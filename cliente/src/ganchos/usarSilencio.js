// Estado de silencio para los componentes: se mantiene al día si se cambia en otro lugar.
import { useEffect, useState } from 'react';
import { estaSilenciado, cambiarSilencio, escucharSilencio } from '../sonidos/preferenciaSonido.js';

export const usarSilencio = () => {
  const [silenciado, setSilenciado] = useState(estaSilenciado);
  useEffect(() => escucharSilencio(setSilenciado), []);
  return { silenciado, alternar: () => cambiarSilencio(!silenciado) };
};
