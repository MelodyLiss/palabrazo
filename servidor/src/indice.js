// Punto de entrada: revisa la configuración, prepara la base de datos y levanta HTTP + Socket.IO.
import { createServer } from 'node:http';
import { crearAplicacion } from './aplicacion.js';
import { iniciarSockets } from './sockets/iniciarSockets.js';
import { sequelize, verificarConexion } from './configuracion/baseDatos.js';
import { entorno } from './configuracion/entorno.js';
import { verificarEntorno } from './configuracion/verificarEntorno.js';
import { sincronizarModelos } from './modelos/indiceModelos.js';
import { sembrar } from './semillas/sembrar.js';

const prepararBaseDatos = async () => {
  if (!(await verificarConexion())) {
    // En producción no tiene sentido funcionar sin datos: Coolify reinicia el contenedor.
    if (entorno.esProduccion) throw new Error('Sin conexión a la base de datos');
    return;
  }
  await sincronizarModelos();
  await sembrar();
  console.log(`🟢 Base de datos lista (${entorno.baseDatos.dialecto})`);
};

// Al detener el contenedor (nuevo despliegue) cierra conexiones con orden.
const cerrarConOrden = (servidorHttp, io) => async () => {
  console.log('👋 Cerrando servidor…');
  io.close();
  servidorHttp.close();
  await sequelize.close();
  process.exit(0);
};

const arrancar = async () => {
  verificarEntorno();
  await prepararBaseDatos();
  const servidorHttp = createServer(crearAplicacion());
  const io = iniciarSockets(servidorHttp);
  servidorHttp.listen(entorno.puerto, () => {
    console.log(`💥 Palabrazo servidor en el puerto ${entorno.puerto} (orígenes: ${entorno.origenesCliente.join(', ')})`);
  });
  process.once('SIGTERM', cerrarConOrden(servidorHttp, io));
  process.once('SIGINT', cerrarConOrden(servidorHttp, io));
};

arrancar().catch((error) => {
  console.error('🔴 No se pudo arrancar:', error.message);
  process.exit(1);
});
