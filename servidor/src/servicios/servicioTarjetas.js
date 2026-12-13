// Operaciones sobre tarjetas (consignas y palabras).
import { Op } from 'sequelize';
import { Mazo, Tarjeta } from '../modelos/indiceModelos.js';
import { ErrorHttp } from '../utilidades/ErrorHttp.js';
import { mezclar } from '../utilidades/mezclar.js';

const CAMPOS_EDITABLES = ['texto', 'tipo', 'activa', 'mazoId'];

export const listarTarjetasDeMazo = (mazoId) =>
  Tarjeta.findAll({ where: { mazoId }, order: [['createdAt', 'ASC']] });

export const buscarTarjeta = async (id) => {
  const tarjeta = await Tarjeta.findByPk(id);
  if (!tarjeta) throw new ErrorHttp(404, 'Tarjeta no encontrada');
  return tarjeta;
};

export const crearTarjeta = (datos) => Tarjeta.create(datos, { fields: CAMPOS_EDITABLES });

export const actualizarTarjeta = async (id, datos) =>
  (await buscarTarjeta(id)).update(datos, { fields: CAMPOS_EDITABLES });

export const eliminarTarjeta = async (id) => (await buscarTarjeta(id)).destroy();

// Saca N consignas activas al azar de los mazos indicados (sin mazos = todo el banco activo).
export const sortearConsignas = async (mazoIds, cantidad) => {
  const filtroMazo = mazoIds?.length ? { mazoId: { [Op.in]: mazoIds } } : {};
  const tarjetas = await Tarjeta.findAll({
    where: { ...filtroMazo, tipo: 'consigna', activa: true },
    include: [{ model: Mazo, as: 'mazo', where: { activo: true }, attributes: ['nombre', 'color'] }],
  });
  return mezclar(tarjetas).slice(0, cantidad);
};
