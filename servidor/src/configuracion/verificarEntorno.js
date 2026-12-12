// Revisa al arrancar que no falten datos importantes. En producción, si faltan, no arranca.
import { entorno } from './entorno.js';

const LARGO_MINIMO_SECRETO = 32;
const SECRETO_DESARROLLO = 'solo-para-desarrollo-local';

const buscarProblemas = () => {
  const problemas = [];
  if (entorno.admin.secreto.length < LARGO_MINIMO_SECRETO) problemas.push(`SECRETO_TOKEN debe tener al menos ${LARGO_MINIMO_SECRETO} caracteres`);
  if (!entorno.admin.clave) problemas.push('ADMIN_CLAVE está vacía (no se podrá entrar al panel admin)');
  if (entorno.baseDatos.dialecto === 'sqlite') problemas.push('BD_DIALECTO=sqlite es solo para pruebas');
  return problemas;
};

export const verificarEntorno = () => {
  const problemas = buscarProblemas();
  if (problemas.length && entorno.esProduccion) {
    throw new Error(`Configuración incompleta:\n - ${problemas.join('\n - ')}`);
  }
  problemas.forEach((problema) => console.warn(`⚠️  ${problema}`));
  // En desarrollo se usa un secreto fijo para no bloquear el trabajo local.
  if (!entorno.admin.secreto) entorno.admin.secreto = SECRETO_DESARROLLO;
};
