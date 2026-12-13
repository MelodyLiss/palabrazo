// Organismo: sala de espera completa (código, jugadores, configuración, acciones).
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlantillaSala } from '../../plantillas/PlantillaSala/PlantillaSala.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { CodigoSala } from '../../moleculas/CodigoSala/CodigoSala.jsx';
import { ListaJugadores } from '../ListaJugadores/ListaJugadores.jsx';
import { PanelConfiguracion } from '../PanelConfiguracion/PanelConfiguracion.jsx';
import { SelectorAvatar } from '../SelectorAvatar/SelectorAvatar.jsx';
import { TutorialTresEnMente } from '../TutorialTresEnMente/TutorialTresEnMente.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import { usarAvatarInicial } from '../../../ganchos/usarAvatarInicial.js';
import { hayAvatares } from '../../../datos/catalogoAvatares.js';
import { elegirAvatar } from '../../../servicios/accionesSala.js';

export const SalaDeEspera = () => {
  const { sala, jugadorId, esAnfitrion, configurar, iniciar, salir } = usarSala();
  const { ejecutar, error } = usarAccion();
  const navegar = useNavigate();
  const [verTutorial, setVerTutorial] = useState(false);
  const [verAvatares, setVerAvatares] = useState(false);
  const avatar = usarAccion();
  usarAvatarInicial(sala, jugadorId);

  const abandonar = async () => {
    await salir();
    navegar('/');
  };

  return (
    <>
      {verTutorial && <TutorialTresEnMente alCerrar={() => setVerTutorial(false)} />}
      {verAvatares && (
        <SelectorAvatar
          jugadores={sala.jugadores}
          jugadorId={jugadorId}
          error={avatar.error}
          alElegir={(id) => avatar.ejecutar(() => elegirAvatar(id))}
          alCerrar={() => setVerAvatares(false)}
        />
      )}
      <PlantillaSala
        encabezado={
          <>
            <Titulo nivel={2}>Tres en Mente</Titulo>
            <CodigoSala codigo={sala.codigo} />
            <Boton variante="celeste" tamano="chico" onClick={() => setVerTutorial(true)}>¿Cómo se juega? 📖</Boton>
          </>
        }
        izquierda={
          <ListaJugadores
            jugadores={sala.jugadores}
            anfitrionId={sala.anfitrionId}
            jugadorId={jugadorId}
            alCambiarAvatar={hayAvatares ? () => setVerAvatares(true) : undefined}
          />
        }
        derecha={
          <PanelConfiguracion
            configuracion={sala.configuracion}
            editable={esAnfitrion}
            alCambiar={(cambios) => ejecutar(() => configurar(cambios))}
          />
        }
        acciones={
          <>
            <MensajeError mensaje={error} />
            <Boton variante="blanco" onClick={abandonar}>Salir</Boton>
            {esAnfitrion ? (
              <Boton variante="fucsia" onClick={() => ejecutar(iniciar)}>¡Comenzar!</Boton>
            ) : (
              <Titulo nivel={3} color="blanco">Esperando al anfitrión…</Titulo>
            )}
          </>
        }
      />
    </>
  );
};
