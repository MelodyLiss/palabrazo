// Valores por defecto y validación de la configuración que elige el anfitrión.

export const CONFIGURACION_POR_DEFECTO = {
  modoTiempo: 'sinTiempo', // 'conTiempo' | 'sinTiempo'
  segundosPorRonda: 90,
  vueltas: 1,
  origenConsignas: 'banco', // 'banco' | 'jugadores'
  mazoIds: [],
};

const limitar = (valor, minimo, maximo, porDefecto) => {
  const numero = Math.round(Number(valor));
  return Number.isFinite(numero) ? Math.min(maximo, Math.max(minimo, numero)) : porDefecto;
};

const elegirOpcion = (valor, opciones, porDefecto) => (opciones.includes(valor) ? valor : porDefecto);

const limpiarIds = (ids) => (Array.isArray(ids) ? ids.map(Number).filter(Number.isInteger) : []);

export const normalizarConfiguracion = (cambios = {}, actual = CONFIGURACION_POR_DEFECTO) => {
  const mezcla = { ...actual, ...cambios };
  return {
    modoTiempo: elegirOpcion(mezcla.modoTiempo, ['conTiempo', 'sinTiempo'], actual.modoTiempo),
    segundosPorRonda: limitar(mezcla.segundosPorRonda, 15, 600, actual.segundosPorRonda),
    vueltas: limitar(mezcla.vueltas, 1, 5, actual.vueltas),
    origenConsignas: elegirOpcion(mezcla.origenConsignas, ['banco', 'jugadores'], actual.origenConsignas),
    mazoIds: limpiarIds(mezcla.mazoIds),
  };
};
