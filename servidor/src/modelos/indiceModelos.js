// Reúne los modelos, define relaciones y sincroniza tablas.
import { sequelize } from '../configuracion/baseDatos.js';
import { Mazo } from './Mazo.js';
import { Tarjeta } from './Tarjeta.js';
import { Configuracion } from './Configuracion.js';

Mazo.hasMany(Tarjeta, { as: 'tarjetas', foreignKey: 'mazoId', onDelete: 'CASCADE' });
Tarjeta.belongsTo(Mazo, { as: 'mazo', foreignKey: 'mazoId' });

export const sincronizarModelos = () => sequelize.sync();

export { Mazo, Tarjeta, Configuracion };
