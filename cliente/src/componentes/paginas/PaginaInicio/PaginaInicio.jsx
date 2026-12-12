// Página: portada de Palabrazo con entrada animada.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import { PlantillaCentrada } from '../../plantillas/PlantillaCentrada/PlantillaCentrada.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { TarjetaConsigna } from '../../moleculas/TarjetaConsigna/TarjetaConsigna.jsx';
import { FormularioEntrada } from '../../organismos/FormularioEntrada/FormularioEntrada.jsx';
import { animarEntradaImpacto } from '../../../animaciones/animarEntradaImpacto.js';
import { usarSala } from '../../../contexto/ContextoSala.jsx';
import { usarEntradaSala } from '../../../ganchos/usarEntradaSala.js';
import './PaginaInicio.css';

export const PaginaInicio = () => {
  const contenedor = useRef(null);
  const { sala } = usarSala();
  const entrada = usarEntradaSala();
  const navegar = useNavigate();

  useGSAP(() => animarEntradaImpacto('.pagina-inicio__animable'), { scope: contenedor });

  return (
    <div ref={contenedor}>
      <PlantillaCentrada>
        <div className="pagina-inicio__logo pagina-inicio__animable">
          <Titulo>¡Palabrazo!</Titulo>
        </div>
        <div className="pagina-inicio__animable">
          <TarjetaConsigna etiqueta="Juego" texto="Tres en Mente: piensa igual que los demás" />
        </div>
        {sala && (
          <div className="pagina-inicio__animable">
            <Boton variante="naranja" onClick={() => navegar(`/sala/${sala.codigo}`)}>
              Volver a mi sala {sala.codigo}
            </Boton>
          </div>
        )}
        <div className="pagina-inicio__animable">
          <FormularioEntrada {...entrada} />
        </div>
      </PlantillaCentrada>
    </div>
  );
};
