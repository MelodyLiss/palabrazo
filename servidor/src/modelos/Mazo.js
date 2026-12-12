// Modelo: un mazo agrupa tarjetas por tema (ej.: "One Piece", "Cocina").
import { DataTypes } from 'sequelize';
import { sequelize } from '../configuracion/baseDatos.js';

export const Mazo = sequelize.define(
  'Mazo',
  {
    nombre: {
      type: DataTypes.STRING(80),
      allowNull: false,
      unique: { msg: 'Ya existe un mazo con ese nombre' },
      validate: { notEmpty: { msg: 'El mazo necesita un nombre' } },
    },
    descripcion: { type: DataTypes.STRING(255), defaultValue: '' },
    color: { type: DataTypes.STRING(20), defaultValue: 'amarillo' },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  { tableName: 'mazos' },
);
