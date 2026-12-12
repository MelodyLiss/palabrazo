// Molécula: carta que otro jugador mostró para la carta volteada, con su estado
// (coincide, ¡estrella!, por votar o no vale). Entra girando al aparecer.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { MarcaCirculo } from '../../atomos/MarcaCirculo/MarcaCirculo.jsx';
import { MarcaEstrella } from '../../atomos/MarcaEstrella/MarcaEstrella.jsx';
import './RespuestaJugador.css';

const ESTADOS = {
  estrella: { texto: '¡WOW!', color: 'amarillo' },
  coincide: { texto: '¡Igual!', color: 'verde' },
  aceptada: { texto: '¡Vale!', color: 'verde' },
  porVotar: { texto: '¿Vale?', color: 'naranja' },
  rechazada: { texto: 'No vale', color: 'blanco' },
};

export const estadoRespuesta = ({ aceptado, estrella, automatica }) => {
  if (aceptado === undefined) return 'porVotar';
  if (!aceptado) return 'rechazada';
  if (estrella) return 'estrella';
  return automatica ? 'coincide' : 'aceptada';
};

export const RespuestaJugador = ({ jugador, texto, estado }) => {
  const carta = useRef(null);
  useGSAP(() => {
    gsap.from(carta.current, { rotateY: 90, y: 40, scale: 0.6, duration: 0.5, ease: 'back.out(2)' });
  }, []);
  const aceptada = ['coincide', 'aceptada', 'estrella'].includes(estado);

  return (
    <div ref={carta} className={`respuesta-jugador respuesta-jugador--${estado}`}>
      <span className={`respuesta-jugador__nombre fondo-${jugador?.color}`}>{jugador?.apodo}</span>
      <span className="respuesta-jugador__texto">{texto}</span>
      {aceptada && <MarcaCirculo />}
      {estado === 'estrella' && <MarcaEstrella />}
      <span className={`respuesta-jugador__estado fondo-${ESTADOS[estado].color}`}>{ESTADOS[estado].texto}</span>
    </div>
  );
};
