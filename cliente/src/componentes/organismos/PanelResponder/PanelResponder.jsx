// Organismo: con la carta volteada, cada jugador toca su respuesta si coincide o dice "No tengo".
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { FilaCartas } from '../FilaCartas/FilaCartas.jsx';
import './PanelResponder.css';

const Aviso = ({ children }) => (
  <div className="panel-responder panel-responder--aviso">
    <Titulo nivel={3}>{children}</Titulo>
  </div>
);

export const PanelResponder = ({ revelacion, esMiTurno, totalResponden, alResponder }) => {
  const cartaActual = revelacion.cartas[revelacion.indiceActual];
  const conteo = `${revelacion.respondieron.length}/${totalResponden}`;

  if (revelacion.fase !== 'respondiendo') return null;
  if (esMiTurno) return <Aviso>Los demás buscan su respuesta… ({conteo})</Aviso>;
  if (revelacion.yaRespondi) return <Aviso>¡Listo! Esperando al resto ({conteo})</Aviso>;
  if (revelacion.misCartas.length === 0) return <Aviso>No te quedan respuestas en esta ronda</Aviso>;

  return (
    <div className="panel-responder">
      <FilaCartas
        titulo={`¿Pusiste «${cartaActual?.texto}» o algo parecido? Toca tu carta`}
        cartas={revelacion.misCartas}
        color="blanco"
        elegible
        alElegir={alResponder}
      />
      <Boton variante="blanco" onClick={() => alResponder(null)}>No tengo</Boton>
    </div>
  );
};
