// Modelo: pares clave/valor ajustables desde el panel admin (ej.: puntajes).
import { DataTypes } from 'sequelize';
import { sequelize } from '../configuracion/baseDatos.js';

export const Configuracion = sequelize.define(
  'Configuracion',
  {
    clave: { type: DataTypes.STRING(60), primaryKey: true },
    valor: { type: DataTypes.JSON, allowNull: false },
  },
  { tableName: 'configuraciones' },
);
