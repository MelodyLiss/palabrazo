// Último middleware: traduce errores a respuestas JSON.
const ERRORES_VALIDACION = ['SequelizeValidationError', 'SequelizeUniqueConstraintError'];

const describirValidacion = (error) => error.errors?.map((detalle) => detalle.message).join(', ');

export const manejarErrores = (error, _peticion, respuesta, _siguiente) => {
  if (ERRORES_VALIDACION.includes(error.name)) {
    return respuesta.status(400).json({ error: describirValidacion(error) || 'Datos inválidos' });
  }
  const estado = error.estado || 500;
  if (estado === 500) console.error('💥', error);
  respuesta.status(estado).json({ error: estado === 500 ? 'Error interno del servidor' : error.message });
};
