// Modelo: una tarjeta es una consigna ("Cosas de cocina") o una palabra ("Gato").
import { DataTypes } from 'sequelize';
import { sequelize } from '../configuracion/baseDatos.js';

export const TIPOS_TARJETA = ['consigna', 'palabra'];

export const Tarjeta = sequelize.define(
  'Tarjeta',
  {
    texto: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: { msg: 'La tarjeta necesita un texto' } },
    },
    tipo: { type: DataTypes.ENUM(...TIPOS_TARJETA), allowNull: false, defaultValue: 'consigna' },
    activa: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  { tableName: 'tarjetas' },
);
