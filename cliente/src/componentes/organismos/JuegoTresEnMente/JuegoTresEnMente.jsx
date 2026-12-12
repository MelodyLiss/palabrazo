// Organismo: elige la pantalla según la etapa de la partida.
import { PantallaPropuestas } from '../PantallaPropuestas/PantallaPropuestas.jsx';
import { PantallaEscritura } from '../PantallaEscritura/PantallaEscritura.jsx';
import { PantallaRevelacion } from '../PantallaRevelacion/PantallaRevelacion.jsx';
import { PantallaResumenVuelta } from '../PantallaResumenVuelta/PantallaResumenVuelta.jsx';
import { PantallaFinPartida } from '../PantallaFinPartida/PantallaFinPartida.jsx';
import { PlantillaCentrada } from '../../plantillas/PlantillaCentrada/PlantillaCentrada.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';

const PANTALLAS = {
  proponiendo: PantallaPropuestas,
  escribiendo: PantallaEscritura,
  revelacion: PantallaRevelacion,
  resumen: PantallaResumenVuelta,
  fin: PantallaFinPartida,
};

const PantallaCargando = () => (
  <PlantillaCentrada>
    <Titulo nivel={2}>Barajando consignas…</Titulo>
  </PlantillaCentrada>
);

export const JuegoTresEnMente = () => {
  const { sala } = usarSala();
  const Pantalla = PANTALLAS[sala.partida?.etapa] ?? PantallaCargando;
  return <Pantalla />;
};
