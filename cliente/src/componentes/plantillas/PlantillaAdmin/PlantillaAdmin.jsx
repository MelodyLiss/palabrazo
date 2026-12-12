// Plantilla: encabezado + columna lateral + zona principal + zona inferior.
import './PlantillaAdmin.css';

export const PlantillaAdmin = ({ encabezado, lateral, principal, inferior }) => (
  <div className="plantilla-admin">
    <header className="plantilla-admin__encabezado">{encabezado}</header>
    <aside className="plantilla-admin__lateral">{lateral}</aside>
    <main className="plantilla-admin__principal">{principal}</main>
    <section className="plantilla-admin__inferior">{inferior}</section>
  </div>
);
