// Página: panel de administración (login o gestión del banco).
import { useState } from 'react';
import { PlantillaCentrada } from '../../plantillas/PlantillaCentrada/PlantillaCentrada.jsx';
import { PlantillaAdmin } from '../../plantillas/PlantillaAdmin/PlantillaAdmin.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { FormularioLoginAdmin } from '../../organismos/FormularioLoginAdmin/FormularioLoginAdmin.jsx';
import { ListaMazos } from '../../organismos/ListaMazos/ListaMazos.jsx';
import { ListaTarjetas } from '../../organismos/ListaTarjetas/ListaTarjetas.jsx';
import { PanelPuntajes } from '../../organismos/PanelPuntajes/PanelPuntajes.jsx';
import { usarSesionAdmin } from '../../../ganchos/usarSesionAdmin.js';

const AvisoSinMazo = () => (
  <Caja>
    <Titulo nivel={3} color="blanco">Elige un mazo para ver sus tarjetas</Titulo>
  </Caja>
);

export const PaginaAdmin = () => {
  const { token, entrar, salir } = usarSesionAdmin();
  const [mazo, setMazo] = useState(null);
  const [version, setVersion] = useState(0);

  if (!token) {
    return (
      <PlantillaCentrada>
        <FormularioLoginAdmin alEntrar={entrar} />
      </PlantillaCentrada>
    );
  }

  return (
    <PlantillaAdmin
      encabezado={
        <>
          <Titulo nivel={2}>Palabrazo · Admin</Titulo>
          <Boton variante="blanco" tamano="chico" onClick={salir}>Salir</Boton>
        </>
      }
      lateral={
        <ListaMazos
          token={token}
          version={version}
          idSeleccionado={mazo?.id}
          alSeleccionar={setMazo}
          alExpirar={salir}
        />
      }
      principal={
        mazo ? (
          <ListaTarjetas token={token} mazo={mazo} alCambiar={() => setVersion((v) => v + 1)} alExpirar={salir} />
        ) : (
          <AvisoSinMazo />
        )
      }
      inferior={<PanelPuntajes token={token} alExpirar={salir} />}
    />
  );
};
