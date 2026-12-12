// Organismo: inicio de sesión del administrador.
import { useRef, useState } from 'react';
import { Caja } from '../../atomos/Caja/Caja.jsx';
import { Titulo } from '../../atomos/Titulo/Titulo.jsx';
import { CampoTexto } from '../../atomos/CampoTexto/CampoTexto.jsx';
import { Boton } from '../../atomos/Boton/Boton.jsx';
import { MensajeError } from '../../atomos/MensajeError/MensajeError.jsx';
import { CampoConEtiqueta } from '../../moleculas/CampoConEtiqueta/CampoConEtiqueta.jsx';
import { usarAccion } from '../../../ganchos/usarAccion.js';
import { animarSacudida } from '../../../animaciones/animarSacudida.js';

export const FormularioLoginAdmin = ({ alEntrar }) => {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const { ejecutar, error } = usarAccion();
  const formulario = useRef(null);

  const enviar = async (evento) => {
    evento.preventDefault();
    const exito = await ejecutar(async () => {
      await alEntrar(usuario, clave);
      return true;
    });
    if (!exito) animarSacudida(formulario.current);
  };

  return (
    <form ref={formulario} onSubmit={enviar}>
      <Caja como="div">
        <Titulo nivel={2} color="fucsia">Panel admin</Titulo>
        <CampoConEtiqueta etiqueta="Usuario">
          <CampoTexto valor={usuario} alCambiar={setUsuario} autoComplete="username" />
        </CampoConEtiqueta>
        <CampoConEtiqueta etiqueta="Clave">
          <CampoTexto valor={clave} alCambiar={setClave} type="password" autoComplete="current-password" />
        </CampoConEtiqueta>
        <MensajeError mensaje={error} />
        <Boton type="submit" variante="fucsia">Entrar</Boton>
      </Caja>
    </form>
  );
};
