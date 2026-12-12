// Lee y centraliza las variables de entorno del servidor.

const leerNumero = (valor, porDefecto) => Number(valor) || porDefecto;

// "https://a.com, https://b.com" -> ['https://a.com', 'https://b.com']
const leerLista = (valor, porDefecto) =>
  (valor || porDefecto).split(',').map((elemento) => elemento.trim().replace(/\/+$/, '')).filter(Boolean);

export const entorno = {
  esProduccion: process.env.NODE_ENV === 'production',
  puerto: leerNumero(process.env.PUERTO, 3001),
  // Orígenes permitidos (CORS). Acepta comodín: https://palabrazo-*.vercel.app
  origenesCliente: leerLista(process.env.ORIGEN_CLIENTE, 'http://localhost:5173'),
  baseDatos: {
    // 'postgres' (normal) o 'sqlite' (solo pruebas locales sin PostgreSQL)
    dialecto: process.env.BD_DIALECTO || 'postgres',
    archivoSqlite: process.env.BD_ARCHIVO_SQLITE || 'datos-prueba.sqlite',
    url: process.env.BD_URL || '', // ej.: postgres://usuario:clave@host:5432/palabrazo (Coolify)
    host: process.env.BD_HOST || 'localhost',
    puerto: leerNumero(process.env.BD_PUERTO, 5432),
    nombre: process.env.BD_NOMBRE || 'palabrazo',
    usuario: process.env.BD_USUARIO || 'postgres',
    clave: process.env.BD_CLAVE || '',
  },
  admin: {
    usuario: process.env.ADMIN_USUARIO || 'admin',
    clave: process.env.ADMIN_CLAVE || '',
    secreto: process.env.SECRETO_TOKEN || '',
  },
};
