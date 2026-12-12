// Instancia única de Sequelize y verificación de conexión.
import { Sequelize } from 'sequelize';
import { entorno } from './entorno.js';

const crearSequelize = ({ dialecto, archivoSqlite, url, nombre, usuario, clave, host, puerto }) => {
  if (dialecto === 'sqlite') return new Sequelize({ dialect: 'sqlite', storage: archivoSqlite, logging: false });
  if (url) return new Sequelize(url, { dialect: 'postgres', logging: false });
  return new Sequelize(nombre, usuario, clave, { host, port: puerto, dialect: 'postgres', logging: false });
};

export const sequelize = crearSequelize(entorno.baseDatos);

export const verificarConexion = async () => {
  try {
    await sequelize.authenticate();
    return true;
  } catch (error) {
    console.error('🔴 No se pudo conectar a la base de datos:', error.message);
    return false;
  }
};
