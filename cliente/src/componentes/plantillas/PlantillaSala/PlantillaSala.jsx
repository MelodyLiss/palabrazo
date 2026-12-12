// Plantilla: encabezado + dos columnas + barra de acciones abajo.
import './PlantillaSala.css';

export const PlantillaSala = ({ encabezado, izquierda, derecha, acciones }) => (
  <div className="plantilla-sala">
    <header className="plantilla-sala__encabezado">{encabezado}</header>
    <section className="plantilla-sala__izquierda">{izquierda}</section>
    <section className="plantilla-sala__derecha">{derecha}</section>
    <footer className="plantilla-sala__acciones">{acciones}</footer>
  </div>
);
