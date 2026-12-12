// Molécula: grupo de botones para elegir una o varias opciones.
import { Boton } from '../../atomos/Boton/Boton.jsx';
import './SelectorOpciones.css';

const estaElegida = (valor, opcion, multiple) => (multiple ? valor.includes(opcion) : valor === opcion);

const alternarEnLista = (lista, opcion) =>
  lista.includes(opcion) ? lista.filter((item) => item !== opcion) : [...lista, opcion];

export const SelectorOpciones = ({ opciones, valor, alCambiar, multiple = false, deshabilitado = false }) => {
  const elegir = (opcion) => alCambiar(multiple ? alternarEnLista(valor, opcion) : opcion);

  return (
    <div className="selector-opciones">
      {opciones.map(({ valor: opcion, etiqueta }) => (
        <Boton
          key={opcion}
          type="button"
          tamano="chico"
          variante={estaElegida(valor, opcion, multiple) ? 'fucsia' : 'blanco'}
          aria-pressed={estaElegida(valor, opcion, multiple)}
          disabled={deshabilitado}
          onClick={() => elegir(opcion)}
        >
          {etiqueta}
        </Boton>
      ))}
    </div>
  );
};
