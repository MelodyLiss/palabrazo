// Decide si un origen (dominio del cliente) puede conectarse. Sirve para Express y Socket.IO.
import { entorno } from './entorno.js';

const escaparRegex = (texto) => texto.replace(/[.+?^${}()|[\]\\]/g, '\\$&');

const aPatron = (origen) => new RegExp(`^${origen.split('*').map(escaparRegex).join('[a-z0-9-]+')}$`, 'i');

const patrones = entorno.origenesCliente.map(aPatron);

export const esOrigenPermitido = (origen) => !origen || patrones.some((patron) => patron.test(origen));

// Formato que esperan "cors" y Socket.IO.
export const validarOrigen = (origen, responder) => responder(null, esOrigenPermitido(origen));
