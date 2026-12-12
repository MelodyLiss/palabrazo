// Plantilla: cabecera arriba, zona central grande, columna lateral y acciones abajo.
// En celular la columna lateral va al final, o arriba del centro si lateralPrimero.
import './PlantillaJuego.css';

export const PlantillaJuego = ({ cabecera, centro, lateral, acciones, lateralPrimero = false }) => (
  <div className={`plantilla-juego ${lateralPrimero ? 'plantilla-juego--lateral-primero' : ''}`}>
    <header className="plantilla-juego__cabecera">{cabecera}</header>
    <main className="plantilla-juego__centro">{centro}</main>
    <aside className="plantilla-juego__lateral">{lateral}</aside>
    <footer className="plantilla-juego__acciones">{acciones}</footer>
  </div>
);
