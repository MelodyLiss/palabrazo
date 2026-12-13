// Componente raíz con las rutas de la aplicación.
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProveedorSala } from './contexto/ContextoSala.jsx';
import { PaginaInicio } from './componentes/paginas/PaginaInicio/PaginaInicio.jsx';
import { PaginaSala } from './componentes/paginas/PaginaSala/PaginaSala.jsx';
import { PaginaAdmin } from './componentes/paginas/PaginaAdmin/PaginaAdmin.jsx';
import { BotonSonido } from './componentes/moleculas/BotonSonido/BotonSonido.jsx';

export const Aplicacion = () => (
  <BrowserRouter>
    <ProveedorSala>
      <Routes>
        <Route path="/" element={<PaginaInicio />} />
        <Route path="/sala/:codigo" element={<PaginaSala />} />
        <Route path="/admin" element={<PaginaAdmin />} />
      </Routes>
      <BotonSonido />
    </ProveedorSala>
  </BrowserRouter>
);
