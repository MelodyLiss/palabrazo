// Convierte un manejador async en uno que responde JSON y deriva errores.
export const envolverAsync = (manejador) => async (peticion, respuesta, siguiente) => {
  try {
    const resultado = await manejador(peticion, respuesta);
    if (!respuesta.headersSent) respuesta.json(resultado ?? { ok: true });
  } catch (error) {
    siguiente(error);
  }
};
