// Operaciones sobre mazos.
import { Mazo, Tarjeta } from '../modelos/indiceModelos.js';
import { ErrorHttp } from '../utilidades/ErrorHttp.js';

const CAMPOS_EDITABLES = ['nombre', 'descripcion', 'color', 'activo'];

const contarTarjetas = (mazo) => {
  const { tarjetas = [], ...datos } = mazo.toJSON();
  return { ...datos, cantidadTarjetas: tarjetas.length };
};

export const listarMazos = async ({ soloActivos = false } = {}) => {
  const mazos = await Mazo.findAll({
    where: soloActivos ? { activo: true } : {},
    include: [{ model: Tarjeta, as: 'tarjetas', attributes: ['id'] }],
    order: [['nombre', 'ASC']],
  });
  return mazos.map(contarTarjetas);
};

export const buscarMazo = async (id) => {
  const mazo = await Mazo.findByPk(id);
  if (!mazo) throw new ErrorHttp(404, 'Mazo no encontrado');
  return mazo;
};

export const crearMazo = (datos) => Mazo.create(datos, { fields: CAMPOS_EDITABLES });

export const actualizarMazo = async (id, datos) => (await buscarMazo(id)).update(datos, { fields: CAMPOS_EDITABLES });

export const eliminarMazo = async (id) => (await buscarMazo(id)).destroy();
