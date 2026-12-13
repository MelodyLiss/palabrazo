// Página: /sala/:codigo. Reconecta, pide apodo si hace falta, o muestra la fase actual.
import { useParams } from 'react-router-dom';
import { PlantillaCentrada } from '../../plantillas/PlantillaCentrada/PlantillaCentrada.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { FormularioEntrada } from '../../organismos/FormularioEntrada/FormularioEntrada.jsx';
import { SalaDeEspera } from '../../organismos/SalaDeEspera/SalaDeEspera.jsx';
import { JuegoTresEnMente } from '../../organismos/JuegoTresEnMente/JuegoTresEnMente.jsx';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarEntradaSala } from '../../../ganchos/usarEntradaSala.js';
import { usarSonidosSala } from '../../../ganchos/usarSonidosSala.js';

const PantallaMensaje = ({ texto }) => (
  <PlantillaCentrada>
    <Titulo nivel={2}>{texto}</Titulo>
  </PlantillaCentrada>
);

const PantallaUnirse = ({ codigo }) => {
  const entrada = usarEntradaSala();
  return (
    <PlantillaCentrada>
      <Titulo nivel={2}>¡Te invitaron a la sala {codigo}!</Titulo>
      <FormularioEntrada {...entrada} codigoInicial={codigo} soloUnirse />
    </PlantillaCentrada>
  );
};

export const PaginaSala = () => {
  const { codigo = '' } = useParams();
  const { sala, reconectando } = usarSala();
  const codigoUrl = codigo.toUpperCase();
  usarSonidosSala(sala);

  if (reconectando) return <PantallaMensaje texto="Reconectando…" />;
  if (!sala || sala.codigo !== codigoUrl) return <PantallaUnirse codigo={codigoUrl} />;
  if (sala.fase === 'espera') return <SalaDeEspera />;
  return <JuegoTresEnMente />;
};
