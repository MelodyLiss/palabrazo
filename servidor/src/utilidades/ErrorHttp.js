// Error con código HTTP, para responder mensajes claros al cliente.
export class ErrorHttp extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}
