// Organismo: resultados finales. Anuncia al ganador y muestra el marcador con el detalle por vuelta.
import { useNavigate } from 'react-router-dom';
import { PlantillaCentrada } from '../../plantillas/PlantillaCentrada/PlantillaCentrada.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { AnuncioImpacto } from '../../moleculas/AnuncioImpacto/AnuncioImpacto.jsx';
import { Marcador } from '../Marcador/Marcador.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { ordenarMarcador } from '../../../utilidades/ordenarMarcador.js';
import { nombrarGanadores } from '../../../utilidades/nombrarGanadores.js';
import './PantallaFinPartida.css';

const textoVueltas = (puntosPorVuelta) => (id) =>
  puntosPorVuelta.length > 1
    ? puntosPorVuelta.map((puntos, indice) => `V${indice + 1}: ${puntos[id] ?? 0}`).join(' · ')
    : undefined;

export const PantallaFinPartida = () => {
  const { sala, salir } = usarSala();
  const navegar = useNavigate();
  const resultados = sala.partida.resultados;
  const filas = ordenarMarcador(sala.jugadores, resultados?.marcador);

  const volverAlInicio = async () => {
    await salir();
    navegar('/');
  };

  return (
    <PlantillaCentrada>
      <AnuncioImpacto texto="¡K.O.!" clave="fin-partida" />
      <div className="pantalla-fin-partida">
        <Titulo>{nombrarGanadores(filas) || '¡Fin de la partida!'}</Titulo>
        <Marcador titulo="Resultado final" filas={filas} detalleVueltas={textoVueltas(resultados?.puntosPorVuelta ?? [])} />
        <Boton variante="amarillo" onClick={volverAlInicio}>Volver al inicio</Boton>
      </div>
    </PlantillaCentrada>
  );
};
