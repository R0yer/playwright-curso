import Ajv from 'ajv';

const ajv = new Ajv({ allErrors: true });

// Devuelve '' si los datos cumplen el esquema; si no, el detalle de los errores
export function validarEsquema(esquema: object, datos: unknown): string {
  const validar = ajv.compile(esquema);
  return validar(datos) ? '' : ajv.errorsText(validar.errors);
}
